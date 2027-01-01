kubectl apply -f web11.yaml
kubectl run curieux --image=busybox:1.37 -- sleep 900
kubectl rollout status deployment web
sleep 5
kubectl apply -f web19.yaml
kubectl get rs
kubectl get pods
kubectl exec curieux -- wget -qO- http://web/vivante
kubectl rollout undo deployment web
kubectl get rs
kubectl apply -f web12.yaml
sleep 20
kubectl get rs
kubectl get pods
kubectl exec curieux -- wget -qO- http://web/vivante
kubectl rollout undo deployment web
kubectl get deployment web -o wide
kubectl rollout history deployment web
kubectl apply -f sonde12.yaml
sleep 20
kubectl get rs
kubectl get pods
kubectl exec curieux -- wget -qO- http://web/vivante
### web11.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: web }
spec:
  replicas: 3
  selector: { matchLabels: { app: web } }
  template: { metadata: { labels: { app: web } }, spec: { containers: [{ name: web, image: "billetterie:1.1" }] } }
---
apiVersion: v1
kind: Service
metadata: { name: web }
spec: { selector: { app: web }, ports: [{ port: 80, targetPort: 8080 }] }
### web19.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: web }
spec:
  replicas: 3
  selector: { matchLabels: { app: web } }
  template: { metadata: { labels: { app: web } }, spec: { containers: [{ name: web, image: "billetterie:1.9" }] } }
### web12.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: web }
spec:
  replicas: 3
  selector: { matchLabels: { app: web } }
  template: { metadata: { labels: { app: web } }, spec: { containers: [{ name: web, image: "billetterie:1.2" }] } }
### sonde12.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: web }
spec:
  replicas: 3
  selector: { matchLabels: { app: web } }
  template: { metadata: { labels: { app: web } }, spec: { containers: [{ name: web, image: "billetterie:1.2", readinessProbe: { httpGet: { path: /prete, port: 8080 }, periodSeconds: 2 } }] } }
