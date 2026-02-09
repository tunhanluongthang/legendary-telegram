export interface IDownloadHistoryItem {
  id: string
  url: string
  type: 'PHOTO' | 'VIDEO'
  downloadedAt: number
  folderPath: string
  fileNames: string[]
}
