import type { ToolDefinition } from './registry'
import { readFileTool, writeFileTool, editFileTool, listDirectoryTool } from './file-tools'
import { globTool, grepTool } from './search-tools'
import { bashTool } from './shell-tools'
import { pickSearchTool, webFetchTool } from './web-search'


export const allTools: ToolDefinition[] = [
  readFileTool,
  writeFileTool,
  listDirectoryTool,
  editFileTool,
  globTool,
  grepTool,
  bashTool,
  pickSearchTool(),
  webFetchTool,
]


// 核心工具
export {
  readFileTool,
  writeFileTool,
  listDirectoryTool,
  editFileTool,
  globTool,
  grepTool,
  bashTool,
}