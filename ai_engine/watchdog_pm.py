import subprocess
import time
import logging
from pathlib import Path
import os
import signal
import sys

# Watchdog Process Manager for Hackathon AI Employee

PROCESSES = {
    'orchestrator': ['uv', 'run', 'python', 'orchestrator.py'],
    'gmail_watcher': ['uv', 'run', 'python', 'watchers/gmail_watcher.py'],
    'file_watcher': ['uv', 'run', 'python', 'watchers/filesystem_watcher.py'],
    # 'whatsapp_watcher': ['uv', 'run', 'python', 'watchers/whatsapp_watcher.py'] # Keeping Whatsapp separate to avoid Playwright auth loops during testing
}

# Add MCP Server to background processes
NODE_PROCESSES = {
    'odoo_mcp': ['node', '../mcp-servers/odoo-mcp/index.js']
}

class SystemWatchdog:
    def __init__(self):
        self.logger = logging.getLogger(self.__class__.__name__)
        self.running_procs = {}

    def start_all(self):
        self.logger.info("Starting all AI Employee processes...")
        # Start Python processes
        for name, cmd in PROCESSES.items():
            self.logger.info(f"Starting {name}...")
            # We run in the current robust environment
            p = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
            self.running_procs[name] = p
            
        # Start Node processes
        for name, cmd in NODE_PROCESSES.items():
            self.logger.info(f"Starting {name}...")
            p = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True)
            self.running_procs[name] = p

    def monitor(self):
        self.logger.info("Watchdog monitoring active. Press Ctrl+C to stop all services.")
        try:
            while True:
                for name, p in self.running_procs.items():
                    if p.poll() is not None:
                        # Process died
                        stdout, stderr = p.communicate()
                        self.logger.warning(f"Process {name} died with exit code {p.returncode}")
                        self.logger.error(f"{name} STDERR: {stderr}")
                        
                        # Restart logic could go here, but for now we just log it
                time.sleep(5)
        except KeyboardInterrupt:
            self.stop_all()

    def stop_all(self):
        self.logger.info("Shutting down all processes...")
        for name, p in self.running_procs.items():
            self.logger.info(f"Terminating {name}...")
            p.terminate()
            try:
                p.wait(timeout=5)
            except subprocess.TimeoutExpired:
                p.kill()
        self.logger.info("Shutdown complete.")
        sys.exit(0)

if __name__ == '__main__':
    logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
    # Make sure we are in ai_engine dir
    os.chdir(Path(__file__).parent)
    
    watchdog = SystemWatchdog()
    
    # Handle termination signals cleanly
    signal.signal(signal.SIGINT, lambda s, f: watchdog.stop_all())
    signal.signal(signal.SIGTERM, lambda s, f: watchdog.stop_all())
    
    watchdog.start_all()
    watchdog.monitor()
