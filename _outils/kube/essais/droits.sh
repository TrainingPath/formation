kubectl create serviceaccount robot
kubectl create role lire --verb=get,list --resource=pods,pods/log --dry-run=client -o yaml
kubectl create role lire --verb=get,list --resource=pods,pods/log
kubectl create rolebinding lire --role=lire --serviceaccount=zz:robot --dry-run=client -o yaml
kubectl create rolebinding lire --role=lire --serviceaccount=zz:robot
kubectl get sa,role,rolebinding
kubectl get rolebinding lire -o wide
kubectl auth can-i get pods --as=system:serviceaccount:zz:robot
kubectl auth can-i delete pods --as=system:serviceaccount:zz:robot
kubectl auth can-i get pods/log --as=system:serviceaccount:zz:robot
kubectl auth can-i get deployments --as=system:serviceaccount:zz:robot
kubectl auth can-i create pods
kubectl auth can-i get nodes --as=system:serviceaccount:zz:robot
kubectl auth can-i get pods/rien --as=system:serviceaccount:zz:robot
kubectl get pods --as=system:serviceaccount:zz:robot
kubectl get deployments --as=system:serviceaccount:zz:robot
kubectl get nodes --as=system:serviceaccount:zz:robot
kubectl create deployment b --image=billetterie:1.0 --as=system:serviceaccount:zz:robot
kubectl apply -f dep.yaml --as=system:serviceaccount:zz:robot
kubectl apply -f dep.yaml
kubectl apply -f dep.yaml --as=system:serviceaccount:zz:robot
kubectl scale deploy b --replicas=3 --as=system:serviceaccount:zz:robot
kubectl delete deploy b --as=system:serviceaccount:zz:robot
kubectl exec deploy/b --as=system:serviceaccount:zz:robot -- ls
kubectl logs deploy/b --as=system:serviceaccount:zz:robot
kubectl rollout restart deploy b --as=system:serviceaccount:zz:robot
kubectl set image deploy/b b=billetterie:1.1 --as=system:serviceaccount:zz:robot
kubectl get secrets --as=system:serviceaccount:zz:robot
kubectl get pods -A --as=system:serviceaccount:zz:robot
kubectl auth can-i --list --as=system:serviceaccount:zz:robot
kubectl create rolebinding voir --clusterrole=view --user=colette
kubectl auth can-i list services --as=colette
kubectl auth can-i list secrets --as=colette
kubectl auth can-i create services --as=colette
kubectl create role x
kubectl create role x --verb=get
kubectl create role x --verb=get --resource=truc
kubectl create rolebinding x
kubectl create rolebinding x --role=lire --serviceaccount=robot
kubectl delete rolebinding lire
kubectl auth can-i get pods --as=system:serviceaccount:zz:robot
kubectl auth whoami --as=system:serviceaccount:zz:robot
### dep.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: b }
spec:
  selector: { matchLabels: { app: b } }
  template:
    metadata: { labels: { app: b } }
    spec:
      containers: [{ name: b, image: "billetterie:1.0" }]
