kubectl apply -f dec.yaml
sleep 70
kubectl describe limitrange/l
kubectl describe job/j
kubectl describe job/rate
kubectl describe cronjob/nuit
kubectl describe pvc/carnet
kubectl describe pvc/seul
kubectl describe statefulset/caisse
kubectl describe hpa/w
kubectl describe pdb/w
kubectl describe networkpolicy/fermee
kubectl describe sa/robot
kubectl describe role/lire
kubectl describe rolebinding/lire
kubectl describe gateway/porte
kubectl describe httproute/route
kubectl describe rs -l app=w
kubectl get limitrange -o wide
kubectl get job -o wide
kubectl get cronjob -o wide
kubectl get pvc -o wide
kubectl get statefulset -o wide
kubectl get hpa -o wide
kubectl get pdb -o wide
kubectl get networkpolicy -o wide
kubectl get sa -o wide
kubectl get role -o wide
kubectl get rolebinding -o wide
kubectl get gateway -o wide
kubectl get httproute -o wide
kubectl get rs -o wide
kubectl get pods
kubectl logs job/j
kubectl logs job/rate
kubectl logs carnet
### dec.yaml
apiVersion: v1
kind: LimitRange
metadata: { name: l }
spec: { limits: [{ type: Container, default: { cpu: 500m, memory: 256Mi }, defaultRequest: { cpu: 100m }, max: { memory: 512Mi } }] }
---
apiVersion: batch/v1
kind: Job
metadata: { name: j }
spec:
  backoffLimit: 2
  template: { spec: { restartPolicy: Never, containers: [{ name: c, image: "busybox:1.37", command: [sh, -c, "echo fait"] }] } }
---
apiVersion: batch/v1
kind: Job
metadata: { name: rate }
spec:
  backoffLimit: 1
  template: { spec: { restartPolicy: Never, containers: [{ name: c, image: "busybox:1.37", command: [sh, -c, "echo non; exit 3"] }] } }
---
apiVersion: batch/v1
kind: CronJob
metadata: { name: nuit }
spec:
  schedule: "*/1 * * * *"
  timeZone: Europe/Brussels
  jobTemplate: { spec: { template: { spec: { restartPolicy: OnFailure, containers: [{ name: c, image: "busybox:1.37", command: [date] }] } } } }
---
apiVersion: v1
kind: PersistentVolumeClaim
metadata: { name: carnet }
spec: { accessModes: [ReadWriteOnce], resources: { requests: { storage: 1Gi } } }
---
apiVersion: v1
kind: PersistentVolumeClaim
metadata: { name: seul }
spec: { accessModes: [ReadWriteOnce], resources: { requests: { storage: 1Gi } } }
---
apiVersion: v1
kind: Service
metadata: { name: caisse }
spec: { clusterIP: None, selector: { app: caisse }, ports: [{ port: 8080 }] }
---
apiVersion: apps/v1
kind: StatefulSet
metadata: { name: caisse }
spec:
  serviceName: caisse
  replicas: 2
  selector: { matchLabels: { app: caisse } }
  template:
    metadata: { labels: { app: caisse } }
    spec: { containers: [{ name: c, image: "billetterie:1.0", ports: [{ containerPort: 8080 }], volumeMounts: [{ name: d, mountPath: /data }] }] }
  volumeClaimTemplates: [{ metadata: { name: d }, spec: { accessModes: [ReadWriteOnce], resources: { requests: { storage: 100Mi } } } }]
---
apiVersion: v1
kind: Pod
metadata: { name: carnet }
spec:
  volumes: [{ name: d, persistentVolumeClaim: { claimName: carnet } }]
  containers: [{ name: c, image: "busybox:1.37", command: [sh, -c, "echo un >> /d/x; cat /d/x; sleep 3600"], volumeMounts: [{ name: d, mountPath: /d }] }]
---
apiVersion: apps/v1
kind: Deployment
metadata: { name: w }
spec:
  replicas: 2
  selector: { matchLabels: { app: w } }
  template: { metadata: { labels: { app: w } }, spec: { containers: [{ name: c, image: "billetterie:1.0", resources: { requests: { cpu: 50m } } }] } }
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata: { name: w }
spec: { scaleTargetRef: { apiVersion: apps/v1, kind: Deployment, name: w }, minReplicas: 2, maxReplicas: 5, metrics: [{ type: Resource, resource: { name: cpu, target: { type: Utilization, averageUtilization: 50 } } }] }
---
apiVersion: policy/v1
kind: PodDisruptionBudget
metadata: { name: w }
spec: { minAvailable: 1, selector: { matchLabels: { app: w } } }
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata: { name: fermee }
spec:
  podSelector: { matchLabels: { app: w } }
  policyTypes: [Ingress, Egress]
  ingress: [{ from: [{ podSelector: { matchLabels: { role: porte } } }, { namespaceSelector: { matchLabels: { a: b } } }], ports: [{ port: 8080 }] }]
  egress: [{ to: [{ ipBlock: { cidr: 10.0.0.0/8 } }] }]
---
apiVersion: v1
kind: ServiceAccount
metadata: { name: robot }
---
apiVersion: rbac.authorization.k8s.io/v1
kind: Role
metadata: { name: lire }
rules: [{ apiGroups: [""], resources: [pods, pods/log], verbs: [get, list] }, { apiGroups: [apps], resources: [deployments], resourceNames: [w], verbs: [patch] }]
---
apiVersion: rbac.authorization.k8s.io/v1
kind: RoleBinding
metadata: { name: lire }
roleRef: { apiGroup: rbac.authorization.k8s.io, kind: Role, name: lire }
subjects: [{ kind: ServiceAccount, name: robot, namespace: default }, { kind: User, name: colette, apiGroup: rbac.authorization.k8s.io }]
---
apiVersion: gateway.networking.k8s.io/v1
kind: Gateway
metadata: { name: porte }
spec: { gatewayClassName: quai, listeners: [{ name: web, protocol: HTTP, port: 80, allowedRoutes: { namespaces: { from: Same } } }] }
---
apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata: { name: route }
spec: { parentRefs: [{ name: porte }], hostnames: [billets.exemple.be], rules: [{ matches: [{ path: { type: PathPrefix, value: / } }], backendRefs: [{ name: w, port: 80, weight: 9 }] }] }
