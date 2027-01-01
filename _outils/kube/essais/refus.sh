kubectl apply -f champ.yaml
kubectl apply -f champs.yaml
kubectl apply -f type.yaml
kubectl apply -f chaine.yaml
kubectl apply -f etiq.yaml
kubectl apply -f sanssel.yaml
kubectl apply -f nom.yaml
kubectl apply -f vide.yaml
kubectl apply -f sorte.yaml
kubectl apply -f version.yaml
kubectl apply -f sanskind.yaml
kubectl apply -f indent.yaml
kubectl apply -f tab.yaml
kubectl apply -f texte.yaml
kubectl apply -f port.yaml
kubectl apply -f svc.yaml
kubectl apply -f svc2.yaml
kubectl apply -f env.yaml
kubectl apply -f quantite.yaml
kubectl apply -f double.yaml
kubectl apply -f bon.yaml
kubectl apply -f bon.yaml
kubectl apply -f champ.yaml
kubectl apply -f type.yaml
kubectl apply -f immuable.yaml
kubectl apply -f sonde.yaml
kubectl apply -f volume.yaml
kubectl apply -f limites.yaml
kubectl apply -f hpa.yaml
kubectl apply -f job.yaml
kubectl apply -f cron.yaml
kubectl apply -f netpol.yaml
kubectl apply -f role.yaml
kubectl apply -f pvc.yaml
kubectl get deploy,svc,pods
### champ.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: b }
spec:
  replica: 3
  selector: { matchLabels: { app: b } }
  template:
    metadata: { labels: { app: b } }
    spec:
      containers: [{ name: b, image: "billetterie:1.0" }]
### champs.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: b2 }
spec:
  replica: 3
  selector: { matchLabels: { app: b } }
  template:
    metadata: { labels: { app: b } }
    spec:
      container: [{ name: b, image: "billetterie:1.0" }]
### type.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: b }
spec:
  replicas: "trois"
  selector: { matchLabels: { app: b } }
  template:
    metadata: { labels: { app: b } }
    spec:
      containers: [{ name: b, image: "billetterie:1.0" }]
### chaine.yaml
apiVersion: v1
kind: ConfigMap
metadata: { name: r }
data:
  PRIX: 12
  OUVERT: true
### etiq.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: b3 }
spec:
  selector: { matchLabels: { app: b } }
  template:
    metadata: { labels: { app: c } }
    spec:
      containers: [{ name: b, image: "billetterie:1.0" }]
### sanssel.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: b4 }
spec:
  template:
    metadata: { labels: { app: c } }
    spec:
      containers: [{ name: b, image: "billetterie:1.0" }]
### nom.yaml
apiVersion: v1
kind: Pod
metadata: { name: Ma_Billetterie }
spec:
  containers: [{ name: b, image: "billetterie:1.0" }]
### vide.yaml
apiVersion: v1
kind: Pod
metadata: { name: v }
spec: {}
### sorte.yaml
apiVersion: apps/v1
kind: Deploiement
metadata: { name: v }
### version.yaml
apiVersion: v1
kind: Deployment
metadata: { name: v }
spec: {}
### sanskind.yaml
metadata: { name: v }
spec: {}
### indent.yaml
apiVersion: v1
kind: Pod
metadata:
  name: v
 spec:
  containers: []
### tab.yaml
apiVersion: v1
kind: Pod
metadata:
	name: v
### texte.yaml
bonjour
### port.yaml
apiVersion: v1
kind: Pod
metadata: { name: v }
spec:
  containers: [{ name: b, image: "billetterie:1.0", ports: [{ containerPort: 80800 }] }]
### svc.yaml
apiVersion: v1
kind: Service
metadata: { name: s }
spec:
  selector: { app: b }
### svc2.yaml
apiVersion: v1
kind: Service
metadata: { name: s }
spec:
  type: Nodeport
  selector: { app: b }
  ports: [{ port: 80, targetPort: 8080 }, { port: 81 }]
### env.yaml
apiVersion: v1
kind: Pod
metadata: { name: v }
spec:
  containers:
    - name: b
      image: billetterie:1.0
      env:
        - name: PRIX
          value: 12
### quantite.yaml
apiVersion: v1
kind: Pod
metadata: { name: v }
spec:
  containers:
    - name: b
      image: billetterie:1.0
      resources: { requests: { cpu: "beaucoup" } }
### double.yaml
apiVersion: v1
kind: Pod
metadata: { name: v }
spec:
  containers:
    - { name: b, image: "billetterie:1.0" }
    - { name: b, image: "billetterie:1.0" }
### bon.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: b }
spec:
  replicas: 1
  selector: { matchLabels: { app: b } }
  template:
    metadata: { labels: { app: b } }
    spec:
      containers: [{ name: b, image: "billetterie:1.0" }]
### immuable.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: b }
spec:
  replicas: 1
  selector: { matchLabels: { app: z } }
  template:
    metadata: { labels: { app: z } }
    spec:
      containers: [{ name: b, image: "billetterie:1.0" }]
### sonde.yaml
apiVersion: v1
kind: Pod
metadata: { name: v }
spec:
  containers:
    - name: b
      image: billetterie:1.0
      readinessProbe: { httpGet: { path: /pret } }
      livenessProbe: { periodSeconds: 5 }
### volume.yaml
apiVersion: v1
kind: Pod
metadata: { name: v }
spec:
  containers:
    - name: b
      image: billetterie:1.0
      volumeMounts: [{ name: disque, mountPath: /donnees }]
### limites.yaml
apiVersion: v1
kind: Pod
metadata: { name: v }
spec:
  containers:
    - name: b
      image: billetterie:1.0
      resources: { requests: { cpu: 500m, memory: 200Mi }, limits: { cpu: 200m, memory: 100Mi } }
### hpa.yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata: { name: b }
spec:
  minReplicas: 5
  maxReplicas: 3
  metrics: [{ type: Resource, resource: { name: cpu, target: { type: Utilization, averageUtilization: 50 } } }]
### job.yaml
apiVersion: batch/v1
kind: Job
metadata: { name: j }
spec:
  template:
    spec:
      containers: [{ name: b, image: "busybox:1.37", command: ["true"] }]
### cron.yaml
apiVersion: batch/v1
kind: CronJob
metadata: { name: j }
spec:
  schedule: "tous les soirs"
  timeZone: Europe/Bruxelles
  jobTemplate:
    spec:
      template:
        spec:
          restartPolicy: Never
          containers: [{ name: b, image: "busybox:1.37", command: ["true"] }]
### netpol.yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata: { name: n }
spec:
  podSelector: { app: b }
### role.yaml
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata: { name: r }
rules:
  - resources: [pods]
### pvc.yaml
apiVersion: v1
kind: PersistentVolumeClaim
metadata: { name: p }
spec:
  resources: { requests: { storage: 1Gi } }
