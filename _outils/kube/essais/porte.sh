kubectl get gatewayclass
kubectl apply -f web.yaml
kubectl get svc
curl -s -o /dev/null -w '%{http_code}\n' http://$(kubectl get svc un -o jsonpath='{.status.loadBalancer.ingress[0].ip}')/vivante
curl -s http://$(kubectl get svc un -o jsonpath='{.status.loadBalancer.ingress[0].ip}')/vivante
kubectl apply -f porte.yaml
kubectl wait --for=condition=Programmed gateway/porte --timeout=90s
kubectl get gateway,httproute
IP=$(kubectl get gateway porte -o jsonpath='{.status.addresses[0].value}')
sleep 5
curl -s -H 'Host: billets.exemple' http://$IP/vivante
curl -s -o /dev/null -w '%{http_code}\n' http://$IP/vivante
curl -s -o /dev/null -w '%{http_code}\n' -H 'Host: autre.exemple' http://$IP/
curl -s -H 'Host: billets.exemple' http://$IP/neuf/vivante
curl -s -o /dev/null -w '%{http_code}\n' -H 'Host: billets.exemple' http://$IP/absente/x
curl -s --resolve billets.exemple:80:$IP http://billets.exemple/vivante
kubectl describe gateway porte
kubectl describe httproute billets
kubectl apply -f casse.yaml
sleep 5
kubectl get httproute casse -o jsonpath='{range .status.parents[0].conditions[*]}{.type}={.status} {.reason}{"\n"}{end}'
curl -s -o /dev/null -w '%{http_code}\n' -H 'Host: casse.exemple' http://$IP/
kubectl apply -f inconnue.yaml
kubectl get gateway inconnue
kubectl delete gateway porte
kubectl get svc un -o jsonpath='{.spec.type} {.spec.ports[0].port}{"\n"}'
kubectl describe svc un
kubectl delete svc un
### web.yaml
apiVersion: apps/v1
kind: Deployment
metadata: { name: un }
spec:
  replicas: 2
  selector: { matchLabels: { app: un } }
  template: { metadata: { labels: { app: un } }, spec: { containers: [{ name: web, image: "billetterie:1.0" }] } }
---
apiVersion: v1
kind: Service
metadata: { name: un }
spec: { type: LoadBalancer, selector: { app: un }, ports: [{ port: 80, targetPort: 8080 }] }
---
apiVersion: v1
kind: Service
metadata: { name: dedans }
spec: { selector: { app: un }, ports: [{ port: 80, targetPort: 8080 }] }
### porte.yaml
apiVersion: gateway.networking.k8s.io/v1
kind: Gateway
metadata: { name: porte }
spec: { gatewayClassName: cloud-provider-kind, listeners: [{ name: web, protocol: HTTP, port: 80 }] }
---
apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata: { name: billets }
spec:
  parentRefs: [{ name: porte }]
  hostnames: [billets.exemple]
  rules:
    - matches: [{ path: { type: PathPrefix, value: /neuf } }]
      filters: [{ type: URLRewrite, urlRewrite: { path: { type: ReplacePrefixMatch, replacePrefixMatch: / } } }]
      backendRefs: [{ name: dedans, port: 80 }]
    - backendRefs: [{ name: dedans, port: 80 }]
### casse.yaml
apiVersion: gateway.networking.k8s.io/v1
kind: HTTPRoute
metadata: { name: casse }
spec: { parentRefs: [{ name: porte }], hostnames: [casse.exemple], rules: [{ backendRefs: [{ name: personne, port: 80 }] }] }
### inconnue.yaml
apiVersion: gateway.networking.k8s.io/v1
kind: Gateway
metadata: { name: inconnue }
spec: { gatewayClassName: absente, listeners: [{ name: web, protocol: HTTP, port: 80 }] }
