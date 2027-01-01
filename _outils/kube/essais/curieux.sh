kubectl apply -f dep.yaml -f svc.yaml
kubectl run essai --image=busybox:1.37 --rm -it --restart=Never -- wget -qO- http://billetterie
kubectl run essai --image=busybox:1.37 --rm -i --restart=Never -- wget -qO- -T 2 http://rien.default.svc.cluster.local.
kubectl run essai --image=busybox:1.37 --rm -i --restart=Never -- sh -c 'echo bonjour; exit 3'
kubectl run curieux --image=busybox:1.37 -- sleep 3600
kubectl exec curieux -- wget -qO- http://billetterie/places
kubectl exec curieux -- nslookup billetterie
kubectl exec curieux -- ls /pas
kubectl exec curieux -- bidule
kubectl exec curieux -- env
kubectl logs curieux
kubectl logs deployment/billetterie
kubectl logs billetterie
kubectl logs -l app=billetterie --tail=1
kubectl exec deploy/billetterie -- printenv HOSTNAME VERSION
kubectl get pod curieux -o jsonpath='{.status.phase}{"\n"}'
kubectl get pods -l app=billetterie -o jsonpath='{range .items[*]}{.status.phase}{" "}{.spec.containers[0].image}{"\n"}{end}'
kubectl get pods -l app=billetterie -o custom-columns=ETAT:.status.phase,IMAGE:.spec.containers[0].image
kubectl delete pod curieux
kubectl delete -f dep.yaml -f svc.yaml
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
