import sqlite3 from 'sqlite3'
import { open } from 'sqlite'
import path from 'node:path'

/**
 * Connects to and opens the SQLite database.
 * 
 * @returns {Promise<import('sqlite').Database>} An opened connection to the database.
 */
export async function getDBConnection() {

const dbPath = path.join('database.db')

 return open({
   filename: dbPath,
   driver: sqlite3.Database
 }) 

} 
