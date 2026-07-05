import { useEffect } from 'react'
import { supabase } from '../lib/supabase'

export default function SupabaseTest() {

  useEffect(() => {

    async function testConnection() {

      const { data, error } =
        await supabase.auth.getSession()

      console.log('SUPABASE DATA:', data)

      console.log('SUPABASE ERROR:', error)
    }

    testConnection()

  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-4xl font-bold">
        Supabase Connected
      </h1>
    </div>
  )
}