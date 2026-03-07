from watchdog.observers import Observer
from watchdog.events import FileSystemEventHandler
from pathlib import Path
import shutil
import time
import logging

class DropFolderHandler(FileSystemEventHandler):
    def __init__(self, vault_path: str):
        self.needs_action = Path(vault_path) / 'Needs_Action'
        self.logger = logging.getLogger(self.__class__.__name__)
        
    def on_created(self, event):
        if event.is_directory:
            return
        source = Path(event.src_path)
        # Ignore if file is created inside Needs_Action somehow
        if self.needs_action in source.parents:
            return

        dest = self.needs_action / f'FILE_{source.name}'
        shutil.copy2(source, dest)
        self.create_metadata(source, dest)
        self.logger.info(f"Processed dropped file: {source.name}")
        
    def create_metadata(self, source: Path, dest: Path):
        meta_path = dest.with_suffix('.md')
        meta_path.write_text(f'''---
type: file_drop
original_name: {source.name}
size: {source.stat().st_size}
---

New file dropped for processing.
''')

class FileSystemWatcher:
    def __init__(self, vault_path: str, watch_folder: str = 'Inbox'):
        self.vault_path = Path(vault_path)
        self.inbox_path = self.vault_path / watch_folder
        self.observer = Observer()
        self.logger = logging.getLogger(self.__class__.__name__)

    def run(self):
        event_handler = DropFolderHandler(self.vault_path)
        self.observer.schedule(event_handler, str(self.inbox_path), recursive=False)
        self.observer.start()
        self.logger.info(f'Started FileSystemWatcher on {self.inbox_path}')
        try:
            while True:
                time.sleep(1)
        except KeyboardInterrupt:
            self.observer.stop()
        self.observer.join()

if __name__ == '__main__':
    logging.basicConfig(level=logging.INFO)
    # Ensure Inbox exists
    inbox = Path('/Users/ammarah/Desktop/Hackathon-0/AI_Employee_Vault/Inbox')
    inbox.mkdir(exist_ok=True, parents=True)
    watcher = FileSystemWatcher('/Users/ammarah/Desktop/Hackathon-0/AI_Employee_Vault')
    watcher.run()
