import time
import logging
from pathlib import Path
import os
import subprocess

class Orchestrator:
    def __init__(self, vault_path: str):
        self.vault_path = Path(vault_path)
        self.needs_action = self.vault_path / 'Needs_Action'
        self.approved = self.vault_path / 'Approved'
        self.logger = logging.getLogger(self.__class__.__name__)

    def run(self):
        self.logger.info("Starting Orchestrator loop...")
        while True:
            try:
                self.check_needs_action()
                self.check_approved()
            except Exception as e:
                self.logger.error(f"Orchestrator encountered an error: {e}")
            
            # Run every 60 seconds
            time.sleep(60)

    def check_needs_action(self):
        # Look for files in Needs_Action
        files = list(self.needs_action.glob('*.md'))
        if files:
            self.logger.info(f"Found {len(files)} items requiring action. Calling Reasoning Engine...")
            self.trigger_reasoning_loop()

    def check_approved(self):
        # Look for files in Approved
        files = list(self.approved.glob('*.md'))
        if files:
            self.logger.info(f"Found {len(files)} approved items. Executing actions...")
            for f in files:
                self.execute_approved_action(f)

    def trigger_reasoning_loop(self):
        """
        In a real deployment, this would kick off a Claude Code CLI process or Ralph Wiggum script.
        For Hackathon simulation:
        """
        self.logger.info(">> Reasoning engine triggered (Simulation)")
        # In actual usage: subprocess.run(['bash', 'ralph_loop.sh'])

    def execute_approved_action(self, filepath: Path):
        """
        In a real deployment, this would invoke the specific MCP server (like sending an email).
        """
        self.logger.info(f">> Executing approved action from {filepath.name}")
        # Mark as done
        dest = self.vault_path / 'Done' / filepath.name
        os.makedirs(self.vault_path / 'Done', exist_ok=True)
        filepath.rename(dest)
        self.logger.info(f">> Action complete. Moved to /Done/{filepath.name}")


if __name__ == '__main__':
    logging.basicConfig(level=logging.INFO)
    orchestrator = Orchestrator('/Users/ammarah/Desktop/Hackathon-0/AI_Employee_Vault')
    orchestrator.run()
