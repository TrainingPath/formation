kubectl label ns zz pod-security.kubernetes.io/enforce=restricted pod-security.kubernetes.io/warn=restricted
kubectl run nu --image=billetterie:1.0
kubectl apply -f dep.yaml
sleep 2
kubectl get deploy,rs,pods
kubectl get events --field-selector reason=FailedCreate
kubectl apply -f racine.yaml
kubectl get pods racine
kubectl describe pod racine
kubectl apply -f nomme.yaml
kubectl get pods nomme
kubectl describe pod nomme
kubectl apply -f bon.yaml
kubectl get pods bon
kubectl exec bon -- id
kubectl exec bon -- touch /app/essai
kubectl exec bon -- sh -c 'echo ok > /tmp/essai; cat /tmp/essai'
kubectl label ns zz pod-security.kubernetes.io/enforce=baseline --overwrite
kubectl apply -f privilege.yaml
kubectl apply -f racine2.yaml
kubectl get pods racine2
kubectl exec racine2 -- id
kubectl exec racine2 -- id -u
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
### racine.yaml
apiVersion: v1
kind: Pod
metadata: { name: racine }
spec:
  securityContext: { runAsNonRoot: true, seccompProfile: { type: RuntimeDefault } }
  containers: [{ name: b, image: "busybox:1.37", command: [sleep, "600"], securityContext: { allowPrivilegeEscalation: false, capabilities: { drop: [ALL] } } }]
### nomme.yaml
apiVersion: v1
kind: Pod
metadata: { name: nomme }
spec:
  securityContext: { runAsNonRoot: true, seccompProfile: { type: RuntimeDefault } }
  containers: [{ name: b, image: "billetterie:1.0", securityContext: { allowPrivilegeEscalation: false, capabilities: { drop: [ALL] } } }]
### bon.yaml
apiVersion: v1
kind: Pod
metadata: { name: bon }
spec:
  securityContext: { runAsNonRoot: true, runAsUser: 1000, seccompProfile: { type: RuntimeDefault } }
  containers: [{ name: b, image: "billetterie:1.0", securityContext: { allowPrivilegeEscalation: false, readOnlyRootFilesystem: true, capabilities: { drop: [ALL] } }, volumeMounts: [{ name: t, mountPath: /tmp }] }]
  volumes: [{ name: t, emptyDir: {} }]
### privilege.yaml
apiVersion: v1
kind: Pod
metadata: { name: privilege }
spec:
  hostNetwork: true
  containers: [{ name: b, image: "billetterie:1.0", securityContext: { privileged: true } }]
  volumes: [{ name: d, hostPath: { path: /etc } }]
### racine2.yaml
apiVersion: v1
kind: Pod
metadata: { name: racine2 }
spec:
  containers: [{ name: b, image: "busybox:1.37", command: [sleep, "600"] }]
