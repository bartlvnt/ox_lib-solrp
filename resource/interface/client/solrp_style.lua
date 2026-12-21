-- SolRP: the player's interface settings (style SolRP / Lebegő, size, comfort options) for the
-- ox_lib page (web/src/solrp/design/theme/theme.ts). A copy of rp-szerver
-- resources/[szn]/szn_sound/client/style_bridge.lua, not an @include: ox_lib starts before
-- szn_sound. Keep the two in step. Loaded by the manifest's 'resource/**/client/*.lua'.

RegisterNUICallback('szn:ui:get', function(_, cb)
    if GetResourceState('szn_sound') ~= 'started' then return cb({}) end
    cb(exports.szn_sound:GetUiPrefs())
end)

-- szn_sound fires this when it starts and on every change (a local event, never from the net).
AddEventHandler('szn_sound:ui', function(prefs)
    SendNUIMessage({ action = 'szn:ui', data = prefs })
end)
