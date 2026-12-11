input.onSound(DetectedSound.Loud, function () {
    music.stopMelody(MelodyStopOptions.All)
})
input.onSound(DetectedSound.Quiet, function () {
    music.stopMelody(MelodyStopOptions.Background)
})
