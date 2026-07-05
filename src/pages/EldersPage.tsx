import { useEffect, useState } from 'react'

import DashboardLayout from '../components/dashboard/DashboardLayout'

import { supabase } from '../lib/supabase'
import { useAuth } from '../context/useAuth'
import type { ElderRecord } from '../types/app'

interface EldersPageProps {
  onNavigate: (page: string) => void
}

export default function EldersPage({
  onNavigate,
}: EldersPageProps) {
  const { user } = useAuth()

  const [elders, setElders] =
    useState<ElderRecord[]>([])

  const [fullName, setFullName] =
    useState('')

  const [age, setAge] =
    useState('')

  const [bloodGroup, setBloodGroup] =
    useState('')

  const [medicalConditions, setMedicalConditions] =
    useState('')

  const [emergencyContact, setEmergencyContact] =
    useState('')

  const [address, setAddress] =
    useState('')

  const [preferredHospital, setPreferredHospital] =
    useState('')

  useEffect(() => {
    if (!user) {
      return
    }

    const currentUser = user

    async function fetchElders() {
      const {
        data,
        error,
      } = await supabase
        .from('elders')
        .select('*')
        .eq('user_id', currentUser.id)

      if (error) {
        console.log(error)
        return
      }

      setElders((data as ElderRecord[]) || [])
    }

    fetchElders()
  }, [user])

  async function addElder() {
    if (!user) return

    const { error } =
      await supabase
        .from('elders')
        .insert([
          {
            user_id: user.id,
            full_name: fullName,
            age,
            blood_group: bloodGroup,
            medical_conditions:
              medicalConditions,
            emergency_contact:
              emergencyContact,
            address,
            preferred_hospital:
              preferredHospital,
          },
        ])

    if (error) {
      alert(error.message)
      return
    }

    alert('Elder Added Successfully')

    setFullName('')
    setAge('')
    setBloodGroup('')
    setMedicalConditions('')
    setEmergencyContact('')
    setAddress('')
    setPreferredHospital('')

    const {
      data,
    } = await supabase
      .from('elders')
      .select('*')
      .eq('user_id', user.id)

    setElders((data as ElderRecord[]) || [])
  }

  return (
    <DashboardLayout onNavigate={onNavigate}>
      <div className="space-y-8">
        <h1 className="text-5xl font-bold text-gray-900">
          Elders
        </h1>

        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-3xl font-bold text-gray-900">
            Add Elder Profile
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            <input
              type="text"
              placeholder="Full Name"
              value={fullName}
              onChange={(e) =>
                setFullName(e.target.value)
              }
              className="p-4 border border-gray-300 rounded-xl"
            />

            <input
              type="text"
              placeholder="Age"
              value={age}
              onChange={(e) =>
                setAge(e.target.value)
              }
              className="p-4 border border-gray-300 rounded-xl"
            />

            <input
              type="text"
              placeholder="Blood Group"
              value={bloodGroup}
              onChange={(e) =>
                setBloodGroup(e.target.value)
              }
              className="p-4 border border-gray-300 rounded-xl"
            />

            <input
              type="text"
              placeholder="Emergency Contact"
              value={emergencyContact}
              onChange={(e) =>
                setEmergencyContact(
                  e.target.value
                )
              }
              className="p-4 border border-gray-300 rounded-xl"
            />

            <input
              type="text"
              placeholder="Preferred Hospital"
              value={preferredHospital}
              onChange={(e) =>
                setPreferredHospital(
                  e.target.value
                )
              }
              className="p-4 border border-gray-300 rounded-xl"
            />

            <textarea
              placeholder="Medical Conditions"
              value={medicalConditions}
              onChange={(e) =>
                setMedicalConditions(
                  e.target.value
                )
              }
              className="p-4 border border-gray-300 rounded-xl min-h-[120px]"
            />

            <textarea
              placeholder="Address"
              value={address}
              onChange={(e) =>
                setAddress(e.target.value)
              }
              className="p-4 border border-gray-300 rounded-xl min-h-[120px]"
            />
          </div>

          <button
            onClick={addElder}
            className="mt-8 px-8 py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
          >
            Save Elder Profile
          </button>
        </div>

        {elders.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">
              Elder Profiles
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {elders.map((elder) => (
                <div
                  key={elder.id}
                  className="bg-white p-6 rounded-2xl shadow-sm"
                >
                  <h3 className="text-2xl font-bold text-gray-900">
                    {elder.full_name}
                  </h3>

                  <div className="mt-4 space-y-2 text-gray-600">
                    <p>
                      Age: {elder.age}
                    </p>
                    <p>
                      Blood Group: {elder.blood_group}
                    </p>
                    <p>
                      Emergency Contact:{' '}
                      {elder.emergency_contact}
                    </p>
                    <p>
                      Preferred Hospital:{' '}
                      {elder.preferred_hospital}
                    </p>
                    <p>
                      Medical Conditions:{' '}
                      {elder.medical_conditions}
                    </p>
                    <p>
                      Address: {elder.address}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
