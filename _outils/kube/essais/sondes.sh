kubectl apply -f a.yaml
sleep 6
kubectl get pods
kubectl describe pod pasprete
kubectl get endpointslices -l kubernetes.io/service-name=s -o jsonpath='{range .items[0].endpoints[*]}{.targetRef.name}{" "}{.conditions.ready}{"\n"}{end}'
sleep 45
kubectl get pods
kubectl describe pod malade
kubectl logs malade
kubectl logs malade -p
kubectl describe pod lente
kubectl delete pod sourde
kubectl delete pod polie
kubectl get events --field-selector involvedObject.name=polie
### a.yaml
apiVersion: v1
kind: Service
metadata: { name: s }
spec: { selector: { app: b }, ports: [{ port: 80, targetPort: 8080 }] }
---
apiVersion: v1
kind: Pod
metadata: { name: pasprete, labels: { app: b } }
spec:
  containers:
    - name: b
      image: billetterie:1.0
      readinessProbe: { httpGet: { path: /absent, port: 8080 }, periodSeconds: 3 }
---
apiVersion: v1
kind: Pod
metadata: { name: prete, labels: { app: b } }
spec:
  containers:
    - name: b
      image: billetterie:1.0
      readinessProbe: { httpGet: { path: /pret, port: 8080 }, periodSeconds: 3 }
---
apiVersion: v1
kind: Pod
metadata: { name: malade }
spec:
  terminationGracePeriodSeconds: 2
  containers:
    - name: b
      image: billetterie:1.0
      livenessProbe: { httpGet: { path: /absent, port: 8080 }, periodSeconds: 5, failureThreshold: 2 }
---
apiVersion: v1
kind: Pod
metadata: { name: lente }
spec:
  containers:
    - name: b
      image: billetterie:1.0
      startupProbe: { tcpSocket: { port: 9090 }, periodSeconds: 5, failureThreshold: 60 }
      readinessProbe: { exec: { command: [cat, /pret] } }
---
apiVersion: v1
kind: Pod
metadata: { name: sourde }
spec:
  terminationGracePeriodSeconds: 4
  containers: [{ name: b, image: "busybox:1.37", command: [sleep, "3600"] }]
---
apiVersion: v1
kind: Pod
metadata: { name: polie }
spec:
  containers: [{ name: b, image: "billetterie:1.0", lifecycle: { preStop: { sleep: { seconds: 2 } } } }]
