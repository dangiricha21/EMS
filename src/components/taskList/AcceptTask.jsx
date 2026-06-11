import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AcceptTask = ({ data, employee, index }) => {

  const [userData, setUserData] = useContext(AuthContext)

  const markComplete = () => {

    const updated = [...userData]

    const emp = updated.find(
      e => e.email === employee.email
    )

    emp.tasks[index].active = false
    emp.tasks[index].completed = true
    emp.tasks[index].newTask = false

    emp.taskCounts.active -= 1
    emp.taskCounts.completed += 1

    setUserData(updated)

    localStorage.setItem(
      'employees',
      JSON.stringify(updated)
    )
  }

  const markFailed = () => {

    const updated = [...userData]

    const emp = updated.find(
      e => e.email === employee.email
    )

    emp.tasks[index].active = false
    emp.tasks[index].failed = true
    emp.tasks[index].newTask = false

    emp.taskCounts.active -= 1
    emp.taskCounts.failed += 1

    setUserData(updated)

    localStorage.setItem(
      'employees',
      JSON.stringify(updated)
    )
  }

  return (
    <div className='flex-shrink-0 h-full w-[300px] p-5 bg-red-400 rounded-xl'>

      <div className='flex justify-between items-center'>
        <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>
          {data.category}
        </h3>

        <h4 className='text-sm'>
          {data.taskDate}
        </h4>
      </div>

      <h2 className='mt-5 text-2xl font-semibold'>
        {data.taskTitle}
      </h2>

      <p className='text-sm mt-2'>
        {data.taskDescription}
      </p>

      <div className='flex justify-between mt-6'>
        <button
          onClick={markComplete}
          className='bg-green-500 rounded font-medium py-1 px-2 text-xs'
        >
          Mark as Completed
        </button>

        <button
          onClick={markFailed}
          className='bg-red-500 rounded font-medium py-1 px-2 text-xs'
        >
          Mark as Failed
        </button>
      </div>

    </div>
  )
}

export default AcceptTask