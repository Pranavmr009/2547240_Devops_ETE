# Cats vs Dogs - DevOps ETE (2547240)

Node.js voting app ("Cats vs Dogs") deployed with Docker Compose, Kubernetes, Helm and GitHub Actions, monitored with Prometheus, Alertmanager and Grafana.

| Task | Files |
|------|-------|
| 1.a Deployment, Service, resources, scaling, rolling update | `k8s/00-namespace.yaml`, `k8s/1a-deployment.yaml`, `k8s/1a-service.yaml` |
| 1.b Job, CronJob, ConfigMap, Secret, Helm | `k8s/1b-*.yaml`, `helm/cats-vs-dogs/` |
| 2.a CI/CD pipeline (build, test, publish, deploy) | `.github/workflows/cicd.yml` |
| 2.b Monitoring and alerting | `monitoring/` |
| 3 Git, GitHub Actions, Dockerfile, Docker Compose | `.github/workflows/ci.yml`, `Dockerfile`, `docker-compose.yml` |

## Run locally

```bash
npm ci && npm test                 # unit tests
cp .env.example .env               # set MONGO_PASSWORD
docker compose up -d --build       # app + MongoDB on http://localhost:3000
```

## Kubernetes (kind)

```bash
kind create cluster --config kind-cluster.yaml
kubectl apply -f k8s/00-namespace.yaml -f k8s/1a-deployment.yaml -f k8s/1a-service.yaml   # http://localhost:31080
helm install catsdogs helm/cats-vs-dogs -n catsdogs-helm --create-namespace               # http://localhost:31081
helm install monitoring prometheus-community/kube-prometheus-stack -n monitoring -f monitoring/kube-prometheus-values.yaml
kubectl apply -f monitoring/mailpit.yaml -f monitoring/alert-rules.yaml -f monitoring/grafana-dashboard-configmap.yaml -f monitoring/traffic-generator.yaml
```

Docker Hub image: `pranav009wxxcvcx/cats-vs-dogs:1.0.0`
