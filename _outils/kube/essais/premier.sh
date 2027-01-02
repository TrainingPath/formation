kubectl apply -f dep.yaml
kubectl get pods
kubectl rollout status deployment/billetterie
kubectl get deploy,rs,pods -o wide
kubectl apply -f svc.yaml
kubectl get svc
kubectl get endpointslices
kubectl describe service billetterie
kubectl describe deployment billetterie
kubectl scale deployment billetterie --replicas=5
kubectl get pods -l app=billetterie
kubectl run essai --image=busybox:1.37 --rm -it --restart=Never -- wget -qO- http://billetterie
kubectl get all
### dep.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: billetterie
spec:
  replicas: 3
  selector:
    matchLabels:
      app: billetterie
  template:
    metadata:
      labels:
        app: billetterie
    spec:
      containers:
        - name: billetterie
          image: billetterie:1.0
          ports:
            - containerPort: 8080
### svc.yaml
apiVersion: v1
kind: Service
metadata:
  name: billetterie
spec:
  selector:
    app: billetterie
  ports:
    - port: 80
      targetPort: 8080
