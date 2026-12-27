# Music

An ad-free, offline music player for your own songs, in a single HTML file.

Open https://marku2s.github.io/music_player/ and install it as an app. The songs you import are stored privately in your browser on that device. Nothing is uploaded.

## Song library (desktop)

`song-library.html` is a separate page for music you are still making. Point it at a folder of Reaper projects, such as one year, and it sorts the renders by song and type (mix, instrumental, draft, test, vocals) from names like `song_mix_rev6.mp3`. A file with only the song name counts as a draft.

It reads the folder in place, read-only, and checks for new renders every 30 seconds while it is visible. Media and backup folders are skipped. The skip list is under "folders".

It needs Chrome or Edge on a computer. In Brave, first enable `brave://flags/#file-system-access-api`.
