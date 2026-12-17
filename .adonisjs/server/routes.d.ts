import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'home': { paramsTuple?: []; params?: {} }
    'signup': { paramsTuple?: []; params?: {} }
    'store-signup': { paramsTuple?: []; params?: {} }
    'login': { paramsTuple?: []; params?: {} }
    'store-login': { paramsTuple?: []; params?: {} }
    'logout': { paramsTuple?: []; params?: {} }
    'decks': { paramsTuple?: []; params?: {} }
    'my-decks': { paramsTuple?: []; params?: {} }
    'add-deck': { paramsTuple?: []; params?: {} }
    'store-deck': { paramsTuple?: []; params?: {} }
    'deck-details': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'edit-deck': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'update-deck': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'delete-deck': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'publish-deck': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'play-deck': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'add-flashcard': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store-flashcard': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'flashcard-details': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'edit-flashcard': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'update-flashcard': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'delete-flashcard': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  GET: {
    'home': { paramsTuple?: []; params?: {} }
    'signup': { paramsTuple?: []; params?: {} }
    'login': { paramsTuple?: []; params?: {} }
    'decks': { paramsTuple?: []; params?: {} }
    'my-decks': { paramsTuple?: []; params?: {} }
    'add-deck': { paramsTuple?: []; params?: {} }
    'deck-details': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'edit-deck': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'play-deck': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'add-flashcard': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'flashcard-details': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'edit-flashcard': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  HEAD: {
    'home': { paramsTuple?: []; params?: {} }
    'signup': { paramsTuple?: []; params?: {} }
    'login': { paramsTuple?: []; params?: {} }
    'decks': { paramsTuple?: []; params?: {} }
    'my-decks': { paramsTuple?: []; params?: {} }
    'add-deck': { paramsTuple?: []; params?: {} }
    'deck-details': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'edit-deck': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'play-deck': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'add-flashcard': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'flashcard-details': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'edit-flashcard': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  POST: {
    'store-signup': { paramsTuple?: []; params?: {} }
    'store-login': { paramsTuple?: []; params?: {} }
    'logout': { paramsTuple?: []; params?: {} }
    'store-deck': { paramsTuple?: []; params?: {} }
    'update-deck': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'delete-deck': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'publish-deck': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'store-flashcard': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'update-flashcard': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'delete-flashcard': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}