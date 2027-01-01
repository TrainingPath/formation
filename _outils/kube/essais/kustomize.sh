kubectl kustomize base
kubectl kustomize essai
kubectl apply -k essai
kubectl get all,cm
kubectl kustomize prod
kubectl diff -k prod
kubectl apply -k prod
kubectl get deploy,cm,ns
kubectl kustomize rien
kubectl kustomize faux
kubectl kustomize faux2
kubectl kustomize faux3
kubectl kustomize faux4
kubectl apply -k base --dry-run=client
kubectl delete -k essai
### base/kustomization.yaml
resources: [deployment.yaml, service.yaml]
configMapGenerator:
  - name: reglages
    literals: [PRIX=12, ACCUEIL=Bonjour]
  - name: textes
    files: [annonce.txt]
secretGenerator:
  - name: caisse
    literals: [mot=lanterne]
labels:
  - pairs: { projet: festival }
### base/annonce.txt
La vente ouvre à dix heures.
À demain !
### base/deployment.yaml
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
          envFrom: [{ configMapRef: { name: reglages } }]
          env: [{ name: MOT, valueFrom: { secretKeyRef: { name: caisse, key: mot } } }]
          volumeMounts: [{ name: t, mountPath: /textes }]
      volumes: [{ name: t, configMap: { name: textes } }]
### base/service.yaml
apiVersion: v1
kind: Service
metadata: { name: b }
spec: { selector: { app: b }, ports: [{ port: 80, targetPort: 8080 }] }
### essai/kustomization.yaml
resources: [../base]
nameSuffix: -essai
images: [{ name: billetterie, newTag: "1.1" }]
configMapGenerator: [{ name: reglages, behavior: merge, literals: [PRIX=1] }]
### prod/kustomization.yaml
resources: [../base]
namePrefix: prod-
replicas: [{ name: b, count: 3 }]
commonAnnotations: { equipe: peniches }
patches:
  - path: memoire.yaml
  - target: { kind: Deployment }
    patch: |-
      - { op: replace, path: /spec/template/spec/containers/0/image, value: "billetterie:1.1" }
      - { op: add, path: /spec/template/spec/containers/0/env/-, value: { name: LIEU, value: prod } }
### prod/memoire.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: b }
spec:
  template:
    spec:
      containers: [{ name: b, resources: { limits: { memory: 128Mi } } }]
### faux/kustomization.yaml
resources: [absent.yaml]
### faux2/kustomization.yaml
ressources: [../base]
### faux3/kustomization.yaml
resources: [../base]
patches: [{ path: p.yaml }]
### faux3/p.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: inconnu }
spec: { replicas: 2 }
### faux4/kustomization.yaml
resources: [../base]
configMapGenerator: [{ name: reglages, literals: [PRIX=1] }]
