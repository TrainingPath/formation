kubectl apply -f a.yaml
kubectl wait --for=condition=Ready pod --all --timeout=60s
kubectl exec curieux -- wget -qO- -T 2 http://b
kubectl apply -f ferme.yaml
sleep 3
kubectl exec curieux -- wget -qO- -T 2 http://b
kubectl apply -f ouvre.yaml
sleep 3
kubectl exec curieux -- wget -qO- -T 2 http://b
kubectl exec porte -- wget -qO- -T 2 http://b
kubectl apply -f sortie.yaml
sleep 3
kubectl exec porte -- wget -qO- -T 2 http://b
kubectl exec porte -- nslookup b.zz.svc.cluster.local
kubectl apply -f dns.yaml
sleep 3
kubectl exec porte -- wget -qO- -T 2 http://b
kubectl get networkpolicy
### a.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: b }
spec:
  selector: { matchLabels: { app: b } }
  template:
    metadata: { labels: { app: b } }
    spec:
      containers: [{ name: b, image: "billetterie:1.0", ports: [{ containerPort: 8080 }] }]
---
apiVersion: v1
kind: Service
metadata: { name: b }
spec: { selector: { app: b }, ports: [{ port: 80, targetPort: 8080 }] }
---
apiVersion: v1
kind: Pod
metadata: { name: curieux, labels: { role: curieux } }
spec: { containers: [{ name: c, image: "busybox:1.37", command: [sleep, "3600"] }] }
---
apiVersion: v1
kind: Pod
metadata: { name: porte, labels: { role: porte } }
spec: { containers: [{ name: c, image: "busybox:1.37", command: [sleep, "3600"] }] }
### ferme.yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata: { name: tout-fermer }
spec: { podSelector: {}, policyTypes: [Ingress] }
### ouvre.yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata: { name: ouvrir-b }
spec:
  podSelector: { matchLabels: { app: b } }
  ingress: [{ from: [{ podSelector: { matchLabels: { role: porte } } }], ports: [{ port: 8080 }] }]
### sortie.yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata: { name: sortie }
spec:
  podSelector: { matchLabels: { role: porte } }
  policyTypes: [Egress]
  egress: [{ to: [{ podSelector: { matchLabels: { app: b } } }] }]
### dns.yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata: { name: dns }
spec:
  podSelector: { matchLabels: { role: porte } }
  policyTypes: [Egress]
  egress: [{ to: [{ namespaceSelector: {} }], ports: [{ port: 53, protocol: UDP }] }]
