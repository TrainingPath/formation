kubectl apply -f a.yaml
kubectl wait --for=condition=Ready pod -l app --timeout=60s
sleep 4
kubectl get deploy b -o yaml
kubectl get rs -l app=b -o yaml
kubectl get pod seul -o yaml
kubectl get svc b -o yaml
kubectl get cm r -o yaml
kubectl get job j -o yaml
kubectl get pod seul -o json
kubectl get pods -l app=b -o name
kubectl get deploy,svc -o name
kubectl get pods --sort-by=.metadata.name
kubectl get pods --field-selector status.phase=Running
kubectl get pods --no-headers
kubectl get pods -l 'app in (b,c)'
kubectl get pods -l app!=b
kubectl get pods -l '!app'
kubectl get deploy b -o jsonpath='{.spec.template.spec.containers[*].image}'
kubectl get deploy b -o jsonpath='{.status.conditions[?(@.type=="Available")].status}'
kubectl get pods -o jsonpath='{.items[0].metadata.labels.app}'
kubectl get deploy b -o jsonpath="{.metadata.annotations['deployment\.kubernetes\.io/revision']}"
kubectl get deploy b -o jsonpath='{.spec.replicas}{"/"}{.status.readyReplicas}'
kubectl patch deploy b -p '{"spec":{"replicas":2}}'
kubectl patch deploy b -p '{"spec":{"replicas":2}}'
kubectl patch deploy b --type=merge -p '{"spec":{"paused":true}}'
kubectl set env deploy/b PRIX=14
kubectl set env deploy/b --list
kubectl rollout restart deploy b
kubectl rollout resume deploy b
kubectl rollout status deploy b
kubectl set resources deploy b --requests=cpu=20m --limits=memory=128Mi
kubectl rollout history deploy b --revision=1
kubectl explain deployment.spec.replicas
kubectl explain pod.spec.containers.image
kubectl explain pod.spec.rien
kubectl explain rien
kubectl top pods
kubectl cluster-info
kubectl api-resources | grep -E "^(pods|deployments|services) "
kubectl get all -n rien
kubectl config get-contexts
kubectl config set-context --current --namespace=autre
kubectl get pods
kubectl config set-context --current --namespace=zz
kubectl delete pod seul --grace-period=0 --force
kubectl delete pod seul --ignore-not-found
kubectl delete deploy b --dry-run=client
kubectl delete deploy b --cascade=orphan
kubectl get rs,pods
### a.yaml
apiVersion: v1
kind: ConfigMap
metadata: { name: r }
data: { PRIX: "12", texte: "un\ndeux\n" }
---
apiVersion: apps/v1
kind: Deployment
metadata: { name: b, labels: { app: b } }
spec:
  replicas: 1
  selector: { matchLabels: { app: b } }
  template:
    metadata: { labels: { app: b } }
    spec:
      containers:
        - name: b
          image: billetterie:1.0
          ports: [{ containerPort: 8080 }]
          env: [{ name: PRIX, valueFrom: { configMapKeyRef: { name: r, key: PRIX } } }]
          readinessProbe: { httpGet: { path: /prete, port: 8080 }, periodSeconds: 2 }
---
apiVersion: v1
kind: Service
metadata: { name: b }
spec: { selector: { app: b }, ports: [{ port: 80, targetPort: 8080 }] }
---
apiVersion: v1
kind: Pod
metadata: { name: seul, labels: { app: c } }
spec: { containers: [{ name: c, image: "billetterie:1.0" }] }
---
apiVersion: batch/v1
kind: Job
metadata: { name: j }
spec: { template: { spec: { restartPolicy: Never, containers: [{ name: c, image: "busybox:1.37", command: [echo, fini] }] } } }
