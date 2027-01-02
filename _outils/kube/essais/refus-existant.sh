kubectl apply -f a.yaml
kubectl apply -f b1.yaml
kubectl apply -f b2.yaml
kubectl apply -f b3.yaml
kubectl apply -f b4.yaml
kubectl apply -f b5.yaml
kubectl apply -f b6.yaml
kubectl apply -f b7.yaml
kubectl apply -f b8.yaml
kubectl apply -f b9.yaml
kubectl apply -f c1.yaml
kubectl apply -f c2.yaml
kubectl apply -f s1.yaml
kubectl apply -f s2.yaml
### a.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: b, labels: { app: b } }
spec:
  replicas: 1
  selector: { matchLabels: { app: b } }
  template:
    metadata: { labels: { app: b } }
    spec:
      containers:
        - name: b
          image: billetterie:1.0
          ports: [{ containerPort: 8080 }]
          env: [{ name: PRIX, value: "12" }]
---
apiVersion: v1
kind: ConfigMap
metadata: { name: r }
data: { PRIX: "12" }
---
apiVersion: v1
kind: Service
metadata: { name: b }
spec: { selector: { app: b }, ports: [{ port: 80, targetPort: 8080 }] }
### b1.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: b, labels: { app: b } }
spec:
  replicas: 1
  selector: { matchLabels: { app: b } }
  template:
    metadata: { labels: { app: b } }
    spec:
      containers:
        - name: b
          imagee: billetterie:1.0
          ports: [{ containerPort: 8080 }]
          env: [{ name: PRIX, value: "12" }]
### b2.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: b, labels: { app: b } }
spec:
  replicas: 1
  selector: { matchLabels: { app: b } }
  template:
    metadata: { labels: { app: b } }
    spec:
      containers:
        - name: b
          image: billetterie:1.0
          ports: [{ containerPort: 8080 }]
          env: [{ name: PRIX, value: 12 }]
### b3.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: b, labels: { app: b } }
spec:
  replicas: "trois"
  selector: { matchLabels: { app: b } }
  template:
    metadata: { labels: { app: b } }
    spec:
      containers:
        - name: b
          image: billetterie:1.0
          ports: [{ containerPort: 8080 }]
          env: [{ name: PRIX, value: "12" }]
### b4.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: b, labels: { app: b } }
spec:
  replicas: 1.5
  selector: { matchLabels: { app: b } }
  template:
    metadata: { labels: { app: b } }
    spec:
      containers:
        - name: b
          image: billetterie:1.0
          ports: [{ containerPort: 8080 }]
          env: [{ name: PRIX, value: "12" }]
### b5.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: b, labels: { app: b } }
spec:
  replicas: 1
  selector: { matchLabels: { app: b } }
  template:
    metadata: { labels: { app: b, v: 1.0 } }
    spec:
      containers:
        - name: b
          image: billetterie:1.0
          ports: [{ containerPort: 8080 }]
          env: [{ name: PRIX, value: "12" }]
### b6.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: b, labels: { app: b } }
spec:
  replicas: 1
  selector: { matchLabels: { app: b } }
  template:
    metadata: { labels: { app: b } }
    spec:
      containers:
        - name: b
          image: billetterie:1.0
          ports: [{ containerPort: 8080 }]
          env: [{ name: PRIX, valeur: "12" }, { name: Z, value: "1" }]
### b7.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: b, labels: { app: b } }
spec:
  replicas: 1
  selector: { matchLabels: { app: b } }
  template:
    metadata: { labels: { app: b } }
    spec:
      containers:
        - name: b
          image:
          ports: [{ containerPort: 8080 }]
          env: [{ name: PRIX, value: "12" }]
### b8.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: b, labels: { app: b } }
spec:
  replicas: 1
  selector: { matchLabels: { app: b } }
  template:
    metadata: { labels: { app: b } }
    spec:
      containers:
        - name: b
          image: billetterie:1.0
          ports: { containerPort: 8080 }
          env: [{ name: PRIX, value: "12" }]
### b9.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: b, labels: { app: b } }
spec:
  replica: 1
  Strategy: {}
  selector: { matchLabels: { app: b } }
  template:
    metadata: { labels: { app: b } }
    spec:
      containers:
        - name: b
          image: billetterie:1.0
          ports: [{ containerPort: 8080 }]
          env: [{ name: PRIX, value: "12" }]
### c1.yaml
apiVersion: v1
kind: ConfigMap
metadata: { name: r }
data: { PRIX: 12 }
### c2.yaml
apiVersion: v1
kind: ConfigMap
metadata: { name: 12 }
data: { PRIX: "12" }
### s1.yaml
apiVersion: v1
kind: Service
metadata: { name: b }
spec: { selector: { app: b }, ports: [{ port: "quatre-vingts", targetPort: 8080 }] }
### s2.yaml
apiVersion: v1
kind: Service
metadata: { name: b }
spec: { selector: { app: 3 }, ports: [{ port: 80, targetPort: 8080 }] }
