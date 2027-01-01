kubectl get nodes
kubectl get nodes -L topology.kubernetes.io/zone
kubectl apply -f web.yaml
kubectl get pods -o wide
kubectl get pdb
kubectl drain quai-worker
kubectl drain quai-worker --ignore-daemonsets
kubectl get nodes
kubectl get pods -o wide
kubectl describe pdb web
kubectl drain quai-worker2 --ignore-daemonsets --timeout=12s
kubectl uncordon quai-worker
kubectl uncordon quai-worker2
kubectl cordon quai-worker
kubectl cordon quai-worker
kubectl get pods -l app=web -o custom-columns=ETAT:.status.phase
kubectl uncordon quai-worker
kubectl rollout restart deployment web
kubectl rollout status deployment web
kubectl get pods -o custom-columns=QUAI:.spec.nodeName --no-headers
kubectl taint node quai-worker en-travaux=oui:NoSchedule
kubectl apply -f gros.yaml
kubectl get pods -l app=gros
kubectl describe pod gros-1
kubectl describe pod gros-2
kubectl taint node quai-worker en-travaux-
kubectl taint node quai-worker en-travaux-
kubectl apply -f ecart.yaml
kubectl get pods -l app=ecart -o custom-columns=ETAT:.status.phase
kubectl describe pod -l app=ecart
kubectl run seul --image=busybox:1.37 --overrides='{"spec":{"nodeName":"quai-worker"}}' -- sleep 600
kubectl drain quai-worker --ignore-daemonsets --timeout=40s
kubectl drain quai-worker --ignore-daemonsets --force --timeout=60s
kubectl uncordon quai-worker
kubectl top nodes --no-headers | wc -l
kubectl describe node quai-worker2
### web.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: web }
spec:
  replicas: 4
  selector: { matchLabels: { app: web } }
  template:
    metadata: { labels: { app: web } }
    spec:
      topologySpreadConstraints: [{ maxSkew: 1, topologyKey: topology.kubernetes.io/zone, whenUnsatisfiable: ScheduleAnyway, labelSelector: { matchLabels: { app: web } } }]
      containers: [{ name: web, image: "billetterie:1.0", readinessProbe: { httpGet: { path: /prete, port: 8080 }, periodSeconds: 2 } }]
---
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata: { name: web }
spec: { minAvailable: 3, selector: { matchLabels: { app: web } } }
### gros.yaml
apiVersion: v1
kind: Pod
metadata: { name: gros-1, labels: { app: gros } }
spec: { containers: [{ name: c, image: "billetterie:1.0", resources: { requests: { cpu: "3" } } }] }
---
apiVersion: v1
kind: Pod
metadata: { name: gros-2, labels: { app: gros } }
spec: { nodeSelector: { disque: rapide }, containers: [{ name: c, image: "billetterie:1.0" }] }
### ecart.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: ecart }
spec:
  replicas: 3
  selector: { matchLabels: { app: ecart } }
  template:
    metadata: { labels: { app: ecart } }
    spec:
      topologySpreadConstraints: [{ maxSkew: 1, topologyKey: kubernetes.io/hostname, whenUnsatisfiable: DoNotSchedule, labelSelector: { matchLabels: { app: ecart } } }]
      containers: [{ name: c, image: "billetterie:1.0" }]
