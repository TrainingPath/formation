kubectl apply -f caisse.yaml
kubectl get statefulset,pods,pvc
kubectl exec caisse-0 -- redis-cli -a lanterne SET places 480
kubectl exec caisse-0 -- redis-cli GET places
kubectl exec caisse-0 -- redis-cli -a faux GET places
kubectl apply -f web.yaml
kubectl rollout status deployment web
kubectl run curieux --image=busybox:1.37 -- sleep 3600
kubectl exec curieux -- wget -qO- http://web/acheter
kubectl exec curieux -- wget -qO- http://web/acheter
kubectl delete pod caisse-0
kubectl get pods
kubectl exec curieux -- wget -qO- http://web/acheter
kubectl exec curieux -- nslookup caisse-0.caisse.zz.svc.cluster.local
kubectl exec curieux -- nslookup caisse.zz.svc.cluster.local
kubectl describe statefulset caisse
kubectl scale statefulset caisse --replicas=3
kubectl get pods,pvc
kubectl scale statefulset caisse --replicas=1
kubectl get pods,pvc
kubectl scale statefulset caisse --replicas=0
kubectl get pods -l app=web
kubectl exec curieux -- wget -qO- -T 3 http://web/
kubectl logs deployment/web --tail=2
kubectl delete statefulset caisse
kubectl get pvc
kubectl delete pvc --all
kubectl get pvc,pv
### caisse.yaml
apiVersion: v1
kind: Service
metadata: { name: caisse }
spec: { clusterIP: None, selector: { app: caisse }, ports: [{ port: 6379 }] }
---
apiVersion: v1
kind: Secret
metadata: { name: caisse }
stringData: { mot-de-passe: lanterne }
---
apiVersion: apps/v1
kind: StatefulSet
metadata: { name: caisse }
spec:
  serviceName: caisse
  selector: { matchLabels: { app: caisse } }
  template:
    metadata: { labels: { app: caisse } }
    spec:
      containers:
        - name: redis
          image: redis:8
          args: ["--appendonly", "yes", "--requirepass", "$(MOT_DE_PASSE)"]
          env: [{ name: MOT_DE_PASSE, valueFrom: { secretKeyRef: { name: caisse, key: mot-de-passe } } }]
          ports: [{ containerPort: 6379 }]
          volumeMounts: [{ name: donnees, mountPath: /data }]
  volumeClaimTemplates:
    - metadata: { name: donnees }
      spec: { accessModes: [ReadWriteOnce], resources: { requests: { storage: 1Gi } } }
### web.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: web }
spec:
  selector: { matchLabels: { app: web } }
  template:
    metadata: { labels: { app: web } }
    spec:
      containers:
        - name: web
          image: billetterie:1.0
          env: [{ name: CAISSE, value: caisse-0.caisse }, { name: MOT_DE_PASSE, valueFrom: { secretKeyRef: { name: caisse, key: mot-de-passe } } }]
          readinessProbe: { httpGet: { path: /vivante, port: 8080 } }
---
apiVersion: v1
kind: Service
metadata: { name: web }
spec: { selector: { app: web }, ports: [{ port: 80, targetPort: 8080 }] }
