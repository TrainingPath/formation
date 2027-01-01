kubectl apply -f web.yaml
kubectl get pods -o custom-columns=QUAI:.spec.nodeName --no-headers
docker stop quai-worker
sleep 20
kubectl get nodes
sleep 60
kubectl get nodes
kubectl get pods
kubectl get endpointslices -l kubernetes.io/service-name=web -o jsonpath='{range .items[0].endpoints[*]}{.conditions.ready}{"\n"}{end}'
kubectl run curieux --image=busybox:1.37 -- sleep 900
kubectl exec curieux -- sh -c 'for i in 1 2 3 4 5 6; do wget -qO- -T 2 http://web/vivante; done'
sleep 75
kubectl get pods -l app=web
kubectl describe node quai-worker
docker start quai-worker
sleep 60
kubectl get nodes
kubectl get pods -l app=web
### web.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: web }
spec:
  replicas: 2
  selector: { matchLabels: { app: web } }
  template:
    metadata: { labels: { app: web } }
    spec: { tolerations: [{ key: node.kubernetes.io/unreachable, operator: Exists, effect: NoExecute, tolerationSeconds: 60 }], containers: [{ name: web, image: "billetterie:1.0", readinessProbe: { httpGet: { path: /prete, port: 8080 }, periodSeconds: 2 } }] }
---
apiVersion: v1
kind: Service
metadata: { name: web }
spec: { selector: { app: web }, ports: [{ port: 80, targetPort: 8080 }] }
