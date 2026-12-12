import { setUiPassword } from '../actions/setUiPassword'
import { storeJson } from '../fileModels/store.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'

// Runs on every init (install, update, restore, and plain restart), and
// re-runs reactively when the watched files change.
export const taskSetPassword = sdk.setupOnInit(async (effects) => {
  const uiPassword = await storeJson.read((s) => s?.uiPassword).const(effects)
  if (!uiPassword) {
    await sdk.action.createOwnTask(effects, setUiPassword, 'critical', {
      reason: i18n('Generate a password to log in to the Stash web interface'),
    })
  }
})
