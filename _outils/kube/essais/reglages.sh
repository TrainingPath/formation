kubectl apply -f a.yaml
kubectl get deploy,cm,secret,pods
kubectl exec deploy/b -- env
kubectl exec deploy/b -- cat /reglages/annonce.txt
kubectl exec deploy/b -- ls /reglages /secrets
kubectl exec deploy/b -- cat /secrets/mot-de-passe
kubectl describe pod -l app=b
kubectl apply -f a2.yaml
kubectl exec deploy/b -- sh -c 'echo $PRIX'
kubectl rollout restart deploy/b
kubectl rollout status deploy/b
kubectl exec deploy/b -- sh -c 'echo $PRIX'
kubectl apply -f manque.yaml
kubectl get pods -l app=m
kubectl describe pod -l app=m
kubectl logs -l app=m
kubectl create cm absente --from-literal=prix=3
sleep 15
kubectl get pods -l app=m
kubectl delete cm r
kubectl get secret s -o yaml
kubectl get secret s -o jsonpath='{.data.mot-de-passe}' | base64 -d
kubectl describe secret s
kubectl exec deploy/b -- sh -c 'exit 7'
kubectl exec deploy/b -- id
kubectl apply -f init.yaml
kubectl get pods init
kubectl logs init
kubectl logs init -c prepare
kubectl logs init -c rien
kubectl describe pod init
### a.yaml
apiVersion: v1
kind: ConfigMap
metadata: { name: r }
data:
  PRIX: "12"
  annonce.txt: |
    La vente ouvre à dix heures.
    Sois à l'heure !
---
apiVersion: v1
kind: Secret
metadata: { name: s }
stringData: { mot-de-passe: lanterne }
---
apiVersion: apps/v1
kind: Deployment
metadata: { name: b }
spec:
  replicas: 1
  selector: { matchLabels: { app: b } }
  template:
    metadata: { labels: { app: b } }
    spec:
      containers:
        - name: b
          image: billetterie:1.0
          ports: [{ containerPort: 8080, name: web }]
          env:
            - { name: PRIX, valueFrom: { configMapKeyRef: { name: r, key: PRIX } } }
            - { name: CLE, valueFrom: { secretKeyRef: { name: s, key: mot-de-passe } } }
            - { name: POD, valueFrom: { fieldRef: { fieldPath: metadata.name } } }
            - { name: MOT, value: "prix : $(PRIX)" }
          volumeMounts:
            - { name: reglages, mountPath: /reglages }
            - { name: secrets, mountPath: /secrets, readOnly: true }
      volumes:
        - { name: reglages, configMap: { name: r } }
        - { name: secrets, secret: { secretName: s } }
### a2.yaml
apiVersion: v1
kind: ConfigMap
metadata: { name: r }
data:
  PRIX: "14"
### manque.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: m }
spec:
  selector: { matchLabels: { app: m } }
  template:
    metadata: { labels: { app: m } }
    spec:
      containers:
        - name: m
          image: billetterie:1.0
          env: [{ name: PRIX, valueFrom: { configMapKeyRef: { name: absente, key: prix } } }]
### init.yaml
apiVersion: v1
kind: Pod
metadata: { name: init }
spec:
  initContainers:
    - { name: prepare, image: "busybox:1.37", command: [sh, -c, "echo je prépare; sleep 2"] }
  containers:
    - { name: web, image: "busybox:1.37", command: [sh, -c, "echo je sers; sleep 3600"] }
    - { name: aide, image: "busybox:1.37", command: [sh, -c, "sleep 3600"] }
