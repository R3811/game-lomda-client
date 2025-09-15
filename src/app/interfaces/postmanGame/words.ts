export interface Words {
    wordText:string,
    wordId:number,
    audioWordUrl:string
}

export interface WordsWithMailboxId extends Words{
    mailboxId:number
}