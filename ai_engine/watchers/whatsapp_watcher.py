from playwright.sync_api import sync_playwright
from datetime import datetime
from pathlib import Path
import json
import logging
import os

from base_watcher import BaseWatcher

class WhatsAppWatcher(BaseWatcher):
    def __init__(self, vault_path: str, session_path: str):
        super().__init__(vault_path, check_interval=30)
        self.session_path = Path(session_path)
        self.keywords = ['urgent', 'asap', 'invoice', 'payment', 'help']
        self.mock_mode = False

        if not os.environ.get("RUN_PLAYWRIGHT_WHATSAPP"):
            self.logger.warning("WhatsApp Watcher requires manual authentication. Running in MOCK mode. Set RUN_PLAYWRIGHT_WHATSAPP=1 to enable real mode.")
            self.mock_mode = True
        
    def check_for_updates(self) -> list:
        if self.mock_mode:
            # Generate a mock whatsapp message for testing purposes
            import random
            if random.random() < 0.2: # 20% chance to generate a message every check
                return [{'text': f'urgent mock message {time.time()}', 'chat': 'Mock User'}]
            return []

        try:
            with sync_playwright() as p:
                browser = p.chromium.launch_persistent_context(
                    self.session_path, headless=True
                )
                page = browser.pages[0]
                page.goto('https://web.whatsapp.com')
                page.wait_for_selector('[data-testid="chat-list"]', timeout=30000)
                
                # Find unread messages
                unread = page.query_selector_all('[aria-label*="unread"]')
                messages = []
                for chat in unread:
                    text = chat.inner_text().lower()
                    if any(kw in text for kw in self.keywords):
                        messages.append({'text': text, 'chat': chat.get_attribute('aria-label')})
                
                browser.close()
                return messages
        except Exception as e:
            self.logger.error(f"Playwright error during WhatsApp check: {e}")
            return []

    def create_action_file(self, message) -> Path:
        content = f'''---
type: whatsapp
from: {message.get('chat', 'Unknown Contact')}
received: {datetime.now().isoformat()}
priority: high
status: pending_review
---

## WhatsApp Message Context
Matched keywords for urgent attention.

### Content
{message.get('text', '')}

## Suggested Actions
- [ ] Draft reply in /Pending_Approval
- [ ] Add to CRM/Accounting
'''
        # Create a unique ID from timestamp
        msg_id = int(datetime.now().timestamp() * 1000)
        filepath = self.needs_action / f'WHATSAPP_{msg_id}.md'
        filepath.write_text(content)
        self.logger.info(f"Created action file for WhatsApp msg {msg_id}")
        return filepath

if __name__ == '__main__':
    logging.basicConfig(level=logging.INFO)
    session_dir = '/tmp/whatsapp_session'
    os.makedirs(session_dir, exist_ok=True)
    watcher = WhatsAppWatcher('/Users/ammarah/Desktop/Hackathon-0/AI_Employee_Vault', session_dir)
    watcher.run()
