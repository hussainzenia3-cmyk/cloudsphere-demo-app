# CloudSphere Demo App

A small React + Vite application for testing the CloudSphere Jenkins deployment pipeline.

## Deployment

The Jenkins pipeline expects the Dockerfile at `app/Dockerfile`.
Push this repository to GitHub, then provide its repository URL and `main` branch
to the CloudSphere `Deploy-User-App` Jenkins job.
