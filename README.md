<div align="center">

![Complaint ChainLK](assets/banner.svg)

[![Live preview](https://img.shields.io/badge/Live_preview-Vercel-101828?style=for-the-badge&logo=vercel)](https://complaint-chain-lk.vercel.app)
![React](https://img.shields.io/badge/React-19-087EA4?style=for-the-badge&logo=react&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-167D69?style=for-the-badge&logo=express)
![Firebase](https://img.shields.io/badge/Firebase-Firestore-DC6000?style=for-the-badge&logo=firebase&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-Maps-628729?style=for-the-badge&logo=leaflet&logoColor=white)

**A public service reporting platform for Sri Lanka**

[Account screens](https://complaint-chain-lk.vercel.app) · [Citizen preview](https://complaint-chain-lk.vercel.app/preview) · [Figma prototype](https://www.figma.com/design/CpJX5fU4TYha0R9fdfkGC4/Project_Final?node-id=0-1) · [Local setup](#local-setup) · [Deployment](#deployment)

</div>

## Overview

Complaint ChainLK helps residents describe problems such as road damage or missed waste collection and pinpoint them on a map.

> [!NOTE]
> In the [citizen preview](https://complaint-chain-lk.vercel.app/preview), select a location, describe an issue and add photos. Refreshing clears the draft. Accounts, submission and tracking are offline.

| Project area | Purpose |
| --- | --- |
| React and Tailwind CSS | Citizen forms, authority dashboards and admin views |
| Leaflet and OpenStreetMap | Interactive location selection |
| Express and Firestore | Account and complaint records |
| Supabase Storage | Profile and complaint photos |

## Local setup

Use Node.js 22 and npm. From the repository root, run

```sh
npm ci
npm --prefix Frontend ci
npm start
```

In a second terminal at the repository root, run `npm --prefix Frontend start`. Open [localhost:3000](http://localhost:3000). The frontend proxies API requests to port 5050.

For connected development, copy `.env.example` to `.env`. Set `FIREBASE_SERVICE_ACCOUNT` to the service account JSON, then supply `SUPABASE_URL`, `SUPABASE_SERVICE_KEY` and `JWT_SECRET`. Use `OPENAI_API_KEY` for optional AI assistance. Keep secrets out of Git.

Local image classification requires Python with Ultralytics and the trained file `runs/classify/demo_classifier/weights/best.pt`. The repository includes base weights only.

## Deployment

Vercel builds from the repository root using `vercel.json`. React serves the interface and `api/index.js` runs Express. Check [API status](https://complaint-chain-lk.vercel.app/api/health) for configuration readiness. Python inference runs locally only.

Before connecting real citizen data, enforce authentication and role checks on the API routes.
