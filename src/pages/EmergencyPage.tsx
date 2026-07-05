import { useEffect, useState } from 'react'

import DashboardLayout from '../components/dashboard/DashboardLayout'

import { supabase } from '../lib/supabase'
import { useAuth } from '../context/useAuth'
import type { EmergencyAlertRecord } from '../types/app'

interface EmergencyPageProps {
  onNavigate: (page: string) => void
}

export default function EmergencyPage({
  onNavigate,
}: EmergencyPageProps) {
  const {
    user,
    role,
  } = useAuth()

  const [alerts, setAlerts] =
    useState<EmergencyAlertRecord[]>([])

  const [elderName, setElderName] =
    useState('')

  const [emergencyType, setEmergencyType] =
    useState('')

  const [location, setLocation] =
    useState('')

  useEffect(() => {
    if (!user || !role) {
      return
    }

    const currentUser = user
    const currentRole = role

    async function fetchAlerts() {
      let query =
        supabase
          .from('emergency_alerts')
          .select('*')
          .eq('status', 'active')
          .order('created_at', {
            ascending: false,
          })

      if (currentRole === 'family_member') {
        query =
          query.eq('user_id', currentUser.id)
      }

      const {
        data,
        error,
      } = await query

      if (error) {
        console.log(error)
        return
      }

      setAlerts((data as EmergencyAlertRecord[]) || [])
    }

    fetchAlerts()
  }, [role, user])

  async function createAlert() {
    if (!user) return

    const { error } =
      await supabase
        .from('emergency_alerts')
        .insert([
          {
            user_id: user.id,
            elder_name: elderName,
            emergency_type: emergencyType,
            location,
            status: 'active',
          },
        ])

    if (error) {
      alert(error.message)
      return
    }

    alert('Emergency Alert Sent')

    setElderName('')
    setEmergencyType('')
    setLocation('')

    const {
      data,
    } = await supabase
      .from('emergency_alerts')
      .select('*')
      .eq('status', 'active')
      .eq('user_id', user.id)
      .order('created_at', {
        ascending: false,
      })

    setAlerts((data as EmergencyAlertRecord[]) || [])
  }

  async function resolveAlert(id: number) {
    const { error } =
      await supabase
        .from('emergency_alerts')
        .update({
          status: 'resolved',
        })
        .eq('id', id)

    if (error) {
      alert(error.message)
      return
    }

    setAlerts((prev) =>
      prev.filter(
        (alert) => alert.id !== id
      )
    )
  }

  return (
    <DashboardLayout onNavigate={onNavigate}>
      <div className="space-y-8">
        <h1 className="text-5xl font-bold text-gray-900">
          Emergency
        </h1>

        {role === 'family_member' && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-red-700">
              Emergency SOS
            </h2>

            <div className="mt-8 space-y-5">
              <input
                type="text"
                placeholder="Elder Name"
                value={elderName}
                onChange={(e) =>
                  setElderName(e.target.value)
                }
                className="w-full p-4 border border-red-300 rounded-xl"
              />

              <input
                type="text"
                placeholder="Emergency Type"
                value={emergencyType}
                onChange={(e) =>
                  setEmergencyType(
                    e.target.value
                  )
                }
                className="w-full p-4 border border-red-300 rounded-xl"
              />

              <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) =>
                  setLocation(e.target.value)
                }
                className="w-full p-4 border border-red-300 rounded-xl"
              />

              <button
                onClick={createAlert}
                className="px-8 py-4 bg-red-600 text-white rounded-xl hover:bg-red-700"
              >
                Send Emergency Alert
              </button>
            </div>
          </div>
        )}

        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Active Emergency Alerts
          </h2>

          {alerts.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 shadow-sm">
              <p className="text-gray-500 text-lg">
                No active emergency alerts.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-red-200"
                >
                  <h3 className="text-2xl font-bold text-red-700">
                    {alert.emergency_type}
                  </h3>

                  <p className="mt-3 text-gray-700">
                    <span className="font-semibold">
                      Elder:
                    </span>{' '}
                    {alert.elder_name}
                  </p>

                  <p className="mt-2 text-gray-700">
                    <span className="font-semibold">
                      Location:
                    </span>{' '}
                    {alert.location}
                  </p>

                  {role === 'helper' && (
                    <button
                      onClick={() =>
                        resolveAlert(alert.id)
                      }
                      className="mt-5 px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700"
                    >
                      Resolve Alert
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
