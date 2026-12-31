node src/server.js > /tmp/web.log 2>&1 &
until curl -sf http://localhost:3000 > /dev/null; do sleep 1; done
echo app is up
