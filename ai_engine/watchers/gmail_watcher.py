import os
import logging
from datetime import datetime
from pathlib import Path
from google.oauth2.credentials import Credentials
from googleapiclient.discovery import build

# Relative import assumes it's run as a module, or we can use absolute import. 
# For simplicity as a standalone script we do:
from base_watcher import BaseWatcher

class GmailWatcher(BaseWatcher):
    def __init__(self, vault_path: str, credentials_path: str):
        super().__init__(vault_path, check_interval=120)
        self.credentials_path = credentials_path
        self.processed_ids = set()
        self.service = None
        self.mock_mode = False
        
        if not os.path.exists(credentials_path):
            self.logger.warning(f"Credentials not found at {credentials_path}. Running in MOCK mode.")
            self.mock_mode = True
        else:
            try:
                self.creds = Credentials.from_authorized_user_file(credentials_path)
                self.service = build('gmail', 'v1', credentials=self.creds)
            except Exception as e:
                self.logger.error(f"Failed to initialize Gmail API: {e}")
                self.mock_mode = True
        
    def check_for_updates(self) -> list:
        if self.mock_mode:
            # Generate a mock email occasionally for testing
            if len(self.processed_ids) == 0:
                mock_msg = {'id': 'mock_1'}
                return [mock_msg]
            return []

        try:
            results = self.service.users().messages().list(
                userId='me', q='is:unread is:important'
            ).execute()
            messages = results.get('messages', [])
            return [m for m in messages if m['id'] not in self.processed_ids]
        except Exception as e:
            self.logger.error(f"Error fetching emails: {e}")
            return []
    
    def create_action_file(self, message) -> Path:
        if self.mock_mode:
            content = f'''---
type: email
from: mock_sender@example.com
subject: Important Mock Email
received: {datetime.now().isoformat()}
priority: high
status: pending
---

## Email Content
This is a mocked email generated because credentials.json is missing. Feel free to process it.

## Suggested Actions
- [ ] Reply to sender
- [ ] Forward to relevant party
- [ ] Archive after processing
'''
            filepath = self.needs_action / f'EMAIL_{message["id"]}.md'
            filepath.write_text(content)
            self.processed_ids.add(message['id'])
            self.logger.info(f"Created mock action file for {message['id']}")
            return filepath

        try:
            msg = self.service.users().messages().get(
                userId='me', id=message['id']
            ).execute()
            
            # Extract headers
            headers = {h['name']: h['value'] for h in msg['payload']['headers']}
            
            content = f'''---
type: email
from: {headers.get('From', 'Unknown')}
subject: {headers.get('Subject', 'No Subject')}
received: {datetime.now().isoformat()}
priority: high
status: pending
---

## Email Content
{msg.get('snippet', '')}

## Suggested Actions
- [ ] Reply to sender
- [ ] Forward to relevant party
- [ ] Archive after processing
'''
            filepath = self.needs_action / f'EMAIL_{message["id"]}.md'
            filepath.write_text(content)
            self.processed_ids.add(message['id'])
            self.logger.info(f"Created action file for email {message['id']}")
            return filepath
        except Exception as e:
            self.logger.error(f"Error creating action file: {e}")
            return None

if __name__ == '__main__':
    logging.basicConfig(level=logging.INFO)
    watcher = GmailWatcher('/Users/ammarah/Desktop/Hackathon-0/AI_Employee_Vault', 'credentials.json')
    watcher.run()
