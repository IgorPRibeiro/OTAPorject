reset server:

docker build -t ota-server .

docker ps

docker stop CONTAINER_ID

docker rm CONTAINER_ID

docker run -d -p 3000:3000 ota-server
