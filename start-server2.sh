kill -9 $(lsof -t -i:3000)
npx tsx server.ts &
