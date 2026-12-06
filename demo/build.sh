#!/bin/bash
# build.sh <scratch dir> <out.mp4>   voice: ElevenLabs if ELEVENLABS_API_KEY in ~/Downloads/binsomnia-sf/.env.local, else macOS say
set -e
D=$1; OUT=$2; cd $D; mkdir -p a; rm -f a/c*.mp4 a/*.wav list.txt
KEY=$(grep -s '^ELEVENLABS_API_KEY=' ~/Downloads/binsomnia-sf/.env.local | cut -d= -f2- | tr -d '"'"'"' \r')
VOICE=${VOICE:-21m00Tcm4TlvDq8ikWAM}
n=$(node -e "console.log(require('./scenes.json').length)")
for ((i=0;i<n;i++)); do
  ii=$(printf %02d $i); [ -f v/f$ii.png ] || continue
  txt=$(node -e "console.log(require('./scenes.json')[$i].say)")
  if [ -n "$KEY" ]; then
    node -e 'process.stdout.write(JSON.stringify({text:process.argv[1],model_id:"eleven_multilingual_v2",voice_settings:{stability:0.45,similarity_boost:0.8,style:0.35}}))' "$txt" > a/req.json
    [ -s a/n$ii.mp3 ] && [ "$(md5 -q -s "$txt")" = "$(cat a/n$ii.txt 2>/dev/null)" ] || { curl -sf --retry 4 --retry-all-errors --retry-delay 2 -X POST "https://api.elevenlabs.io/v1/text-to-speech/$VOICE?output_format=mp3_44100_128" -H "xi-api-key: $KEY" -H "Content-Type: application/json" --data-binary @a/req.json -o a/n$ii.mp3 && md5 -q -s "$txt" > a/n$ii.txt; }
    ffmpeg -loglevel error -y -i a/n$ii.mp3 -ar 44100 -ac 2 a/n$ii.wav
  else
    say -v Samantha -r 190 -o a/n$ii.aiff "$txt"; ffmpeg -loglevel error -y -i a/n$ii.aiff -ar 44100 -ac 2 a/n$ii.wav
  fi
  dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 a/n$ii.wav)
  len=$(node -e "console.log((+process.argv[1]+0.35).toFixed(2))" $dur)
  ffmpeg -loglevel error -y -loop 1 -framerate 30 -t $len -i v/f$ii.png -i a/n$ii.wav -filter_complex \
   "[0]scale=2112:1188,zoompan=z='min(1+0.0006*on,1.05)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=1:s=1920x1080:fps=30,fade=in:0:8,format=yuv420p[v];[1]apad[a]" \
   -map "[v]" -map "[a]" -t $len -c:v libx264 -preset veryfast -crf 20 -c:a aac -b:a 160k -ar 44100 a/c$ii.mp4
  echo "file 'a/c$ii.mp4'" >> list.txt
done
ffmpeg -loglevel error -y -f concat -safe 0 -i list.txt -c copy a/talk.mp4
if [ -f music.mp3 ]; then
  ffmpeg -loglevel error -y -i a/talk.mp4 -stream_loop -1 -i music.mp3 -filter_complex "[1]volume=0.12[m];[0:a][m]amix=inputs=2:duration=first:dropout_transition=0[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 160k "$OUT"
else cp a/talk.mp4 "$OUT"; fi
ffprobe -v error -show_entries format=duration -of csv=p=0 "$OUT"
