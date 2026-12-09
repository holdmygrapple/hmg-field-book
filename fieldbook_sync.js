// ATM10 Field Book sync (client side). Works in single player and on servers.
// Every 5 seconds it reads your FTB Quests team progress (which the server already sends to your client)
// and, when it changes, writes it to local/kubejs/fieldbook_progress.json in this instance.
// The ATM10 Field Book desktop app watches that file and ticks the quests for your team.
// Remove this file to stop syncing. It changes nothing in the game.

let $ClientQuestFile = null
try {
  $ClientQuestFile = Java.loadClass('dev.ftb.mods.ftbquests.client.ClientQuestFile')
} catch (e) {
  console.warn('[FieldBook] FTB Quests client class not found, sync disabled: ' + e)
}

let fieldbookTicks = 0
let fieldbookLast = ''

ClientEvents.tick(() => {
  if (!$ClientQuestFile) return
  fieldbookTicks++
  if (fieldbookTicks % 100 !== 0) return // every 5 seconds
  try {
    let file = $ClientQuestFile.INSTANCE
    if (!file) return
    let team = file.selfTeamData
    if (!team) return
    let tag = team.serializeNBT()
    let done = tag.getCompound('completed')
    let completed = {}
    let count = 0
    done.getAllKeys().forEach(key => {
      completed[String(key)] = String(done.getLong(key))
      count++
    })
    let teamName = String(tag.getString('name'))
    let snapshot = teamName + '|' + count + '|' + JSON.stringify(completed)
    if (snapshot === fieldbookLast) return
    fieldbookLast = snapshot
    JsonIO.write('local/kubejs/fieldbook_progress.json', {
      format: 1,
      team: teamName,
      updated: String(Date.now()),
      completed: completed
    })
  } catch (e) {
    if (fieldbookTicks % 1200 === 0) console.warn('[FieldBook] sync failed: ' + e)
  }
})
