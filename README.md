# 🚀 Kubernetes Local Deployment with Minikube (Task 5)

## 📌 Objective
Deploy and manage a simple Node.js application in Kubernetes using Minikube.

---

## 🛠 Tools Used
- **Minikube** – Local Kubernetes cluster
- **kubectl** – Kubernetes CLI
- **Docker** – Container runtime
- **Node.js** – Sample application

---

## 📂 Project Structure
.
├── deployment.yaml # Kubernetes Deployment configuration
├── service.yaml # Kubernetes Service configuration
├── app.js # Node.js application
├── package.json # Node.js dependencies
└── README.md # Project documentation

yaml
Copy
Edit

---

## 📖 Steps Performed

1. **Start Minikube Cluster**
   ```bash
   minikube start
Create Deployment

bash
Copy
Edit
kubectl apply -f deployment.yaml
Expose Deployment using NodePort

bash
Copy
Edit
kubectl apply -f service.yaml
Check Running Services

bash
Copy
Edit
kubectl get svc
Access Application

Using Minikube tunnel:

bash
Copy
Edit
minikube service node-deployment --url
Or open:

cpp
Copy
Edit
http://127.0.0.1:30080
Scale the Deployment

bash
Copy
Edit
kubectl scale deployment node-deployment --replicas=3
Describe Resources

bash
Copy
Edit
kubectl describe deployment node-deployment
kubectl describe svc node-deployment
📷 Output
Application running in browser:


📌 Notes
NodePort 30080 is mapped to the container’s port 3000.

Works locally in Minikube without external cloud provider.

👨‍💻 Author
Abdul Rahman 
