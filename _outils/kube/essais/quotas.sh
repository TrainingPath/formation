kubectl apply -f q.yaml
kubectl get quota,limitrange
kubectl describe quota
kubectl describe limitrange
kubectl apply -f p.yaml
kubectl get pods
kubectl get pod sage -o jsonpath='{.spec.containers[0].resources}'
kubectl describe quota q
kubectl apply -f d.yaml
sleep 3
kubectl get deploy,rs,pods -l app=d
kubectl describe rs -l app=d
kubectl describe deploy d
kubectl delete limitrange l
kubectl apply -f nu.yaml
kubectl describe ns zz
kubectl get pods -o custom-columns=NOM:.metadata.name,QOS:.status.qosClass
### q.yaml
apiVersion: v1
kind: ResourceQuota
metadata: { name: q }
spec: { hard: { pods: "4", requests.cpu: "1", requests.memory: 1Gi, limits.memory: 2Gi } }
---
apiVersion: v1
kind: LimitRange
metadata: { name: l }
spec:
  limits:
    - type: Container
      default: { cpu: 500m, memory: 256Mi }
      defaultRequest: { cpu: 100m, memory: 128Mi }
      max: { cpu: "1", memory: 512Mi }
### p.yaml
apiVersion: v1
kind: Pod
metadata: { name: sage }
spec:
  containers: [{ name: b, image: "billetterie:1.0" }]
---
apiVersion: v1
kind: Pod
metadata: { name: glouton }
spec:
  containers: [{ name: b, image: "billetterie:1.0", resources: { limits: { memory: 1Gi } } }]
---
apiVersion: v1
kind: Pod
metadata: { name: deux }
spec:
  containers: [{ name: b, image: "billetterie:1.0", resources: { requests: { cpu: 950m } , limits: { cpu: 950m } } }]
### d.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: d, labels: { app: d } }
spec:
  replicas: 6
  selector: { matchLabels: { app: d } }
  template:
    metadata: { labels: { app: d } }
    spec:
      containers: [{ name: b, image: "billetterie:1.0" }]
### nu.yaml
apiVersion: v1
kind: Pod
metadata: { name: nu }
spec:
  containers: [{ name: b, image: "billetterie:1.0" }]
