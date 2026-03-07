#!/bin/bash
# Platinum Tier Vault Synchronization Script
# This script is meant to be run on a cron job (e.g. every 5 minutes)
# on BOTH the Local Executive machine and the Cloud VM Watcher.
# It ensures state is synchronized between the two zones via Git.

VAULT_DIR="/Users/ammarah/Desktop/Hackathon-0/AI_Employee_Vault"

cd "$VAULT_DIR" || exit

echo "Starting Platinum Vault Sync: $(date)"

# 1. Pull latest state from remote
# (This brings in tasks created by the Cloud, or approvals made by the Local machine)
git pull origin main --rebase

# 2. Add all markdown state changes
git add .

# 3. Commit if there are changes
if ! git diff-index --quiet HEAD; then
    git commit -m "Auto-sync vault state [$(date +'%Y-%m-%d %H:%M:%S')]"
    
    # 4. Push to remote
    git push origin main
    echo "Pushed new vault state to origin."
else
    echo "No new changes to sync."
fi

echo "Sync complete."
