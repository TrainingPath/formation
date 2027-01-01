kubectl create deployment b --image=billetterie:1.0 --replicas=2 --port=8080 --dry-run=client -o yaml
kubectl create deployment b --image=billetterie:1.0 --replicas=2
kubectl expose deployment b --port=80 --target-port=8080
kubectl create configmap reglages --from-literal=PRIX=12 --from-literal=ACCUEIL="Bonjour à tous" --dry-run=client -o yaml
kubectl create configmap reglages --from-literal=PRIX=12
kubectl create secret generic caisse --from-literal=mot-de-passe=lanterne --dry-run=client -o yaml
kubectl create secret generic caisse --from-literal=mot-de-passe=lanterne
kubectl get cm,secret
kubectl get configmap reglages -o yaml
kubectl get secret caisse -o jsonpath='{.data.mot-de-passe}'
kubectl describe secret caisse
kubectl describe configmap reglages
kubectl set image deployment/b billetterie=billetterie:1.1
kubectl rollout history deployment/b
kubectl annotate deployment/b kubernetes.io/change-cause="version 1.1"
kubectl rollout history deployment/b
kubectl rollout undo deployment/b
kubectl rollout status deployment/b
kubectl rollout history deployment/b
kubectl rollout restart deployment/b
kubectl rollout undo deployment/b --to-revision=9
kubectl rollout pause deployment/b
kubectl rollout resume deployment/b
kubectl run seul --image=billetterie:1.0
kubectl get pod seul --show-labels
kubectl label pod seul role=essai
kubectl label pod seul role=autre
kubectl label pod seul role=autre --overwrite
kubectl label pod seul role-
kubectl get pods -L run
kubectl annotate pod seul note="à garder"
kubectl scale deployment/b --replicas=3
kubectl autoscale deployment b --min=2 --max=5 --cpu=50%
kubectl get pod rien
kubectl get podz
kubectl gett pods
kubectl get pods --toto
kubectl delete pod rien
kubectl create deployment
kubectl create deployment x
kubectl logs
kubectl exec seul
kubectl describe pod rien
kubectl get pods -n nulle-part
kubectl apply
kubectl apply -f absent.yaml
kubectl scale deployment/b
kubectl set image deployment/b rien=billetterie:1.1
kubectl rollout status pod/seul
kubectl expose pod seul
kubectl wait --for=condition=Ready pod/seul --timeout=30s
kubectl wait --for=delete pod/seul --timeout=2s
kubectl api-resources --namespaced=false -o name
kubectl version
kubectl config current-context --toto
kubectl delete deployment,service --all
kubectl get events --field-selector reason=ScalingReplicaSet
