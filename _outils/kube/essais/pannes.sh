kubectl apply -f p.yaml
kubectl get pods
kubectl describe pod mauvaise-image
kubectl describe pod plante
kubectl describe pod sans-carte
kubectl describe pod trop-gros
kubectl describe pod gourmand
kubectl describe pod fini
kubectl describe pod rate
kubectl logs plante
kubectl logs plante --previous
kubectl logs mauvaise-image
kubectl logs sans-carte
kubectl logs trop-gros
kubectl logs gourmand
kubectl logs gourmand -p
kubectl logs fini
kubectl exec fini -- ls
kubectl exec trop-gros -- ls
kubectl get pod plante -o jsonpath='{.status.containerStatuses[0].state.waiting.reason}'
kubectl get events --field-selector involvedObject.name=trop-gros
### p.yaml
apiVersion: v1
kind: Pod
metadata: { name: mauvaise-image }
spec:
  containers:
    - name: c
      image: billetterie:9.9

---
apiVersion: v1
kind: Pod
metadata: { name: plante }
spec:
  containers:
    - name: c
      image: billetterie:1.2

---
apiVersion: v1
kind: Pod
metadata: { name: sans-carte }
spec:
  containers:
    - name: c
      image: billetterie:1.0
      env: [{ name: PRIX, valueFrom: { configMapKeyRef: { name: absente, key: prix } } }]
---
apiVersion: v1
kind: Pod
metadata: { name: trop-gros }
spec:
  containers:
    - name: c
      image: billetterie:1.0
      resources: { requests: { cpu: 50 } }
---
apiVersion: v1
kind: Pod
metadata: { name: gourmand }
spec:
  containers:
    - name: c
      image: billetterie:1.0
      env: [{ name: MEMOIRE, value: '200' }]
      resources: { limits: { memory: 100Mi } }
---
apiVersion: v1
kind: Pod
metadata: { name: fini }
spec:
  containers:
    - name: c
      image: busybox:1.37
      command: [sh, -c, 'echo bonjour; exit 0']
  restartPolicy: Never
---
apiVersion: v1
kind: Pod
metadata: { name: rate }
spec:
  containers:
    - name: c
      image: busybox:1.37
      command: [sh, -c, 'echo raté; exit 3']
  restartPolicy: Never
---
apiVersion: v1
kind: Pod
metadata: { name: volume-absent }
spec:
  containers:
    - name: c
      image: billetterie:1.0
      volumeMounts: [{ name: v, mountPath: /config }]
  volumes: [{ name: v, configMap: { name: absente } }]
---
apiVersion: v1
kind: Pod
metadata: { name: pasprete }
spec:
  containers:
    - name: c
      image: billetterie:1.0
      readinessProbe: { httpGet: { path: /nulle-part, port: 8080 } }
---
apiVersion: v1
kind: Pod
metadata: { name: tuee }
spec:
  containers:
    - name: c
      image: billetterie:1.0
      livenessProbe: { httpGet: { path: /nulle-part, port: 8080 }, periodSeconds: 3 }
---
apiVersion: v1
kind: Pod
metadata: { name: mauvaise-commande }
spec:
  containers:
    - name: c
      image: busybox:1.37
      command: [pasla]
