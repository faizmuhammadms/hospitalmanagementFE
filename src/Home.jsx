
import React, { useState, useEffect } from 'react'

import {
  Container,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Box
} from '@mui/material'

import axios from 'axios'

function Home() {
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [phone, setPhone] = useState('')
  const [bloodGroup, setBloodGroup] = useState('')

  const [patient, setPatient] = useState([])

  const [editId, setEditId] = useState(null)

  const [filterBlood, setFilterBlood] = useState('')
    useEffect(() => {getData()}, [])

  const getData = async () => {

    try {

      let apiResponse = await axios.get(
        'https://hospitalmanagementbe-1.onrender.com/patients/'
      )

      if (apiResponse.status === 200) {
        setPatient(apiResponse.data)
      }

    } catch (error) {
      console.log(error)
    }

  }


  const onAddClick = async () => {
    try {

      let apiResponse = await axios.post('https://hospitalmanagementbe-1.onrender.com/patients/',
        {
          name,
          age,
          phone,
          bloodGroup,
        }
      )

      if (apiResponse.status === 201) {

        alert('Patient added successfully')

        setName('')
        setAge('')
        setPhone('')
        setBloodGroup('')

        getData()

      }

    } catch (error) {
      console.log(error)
      alert('API calling failed')
    }

  }


  const onDeleteClick = async (id) => {

  try {

    let apiResponse = await axios.delete(`https://hospitalmanagementbe-1.onrender.com/patients/${id}`)
    if (apiResponse.status === 200) {
      alert('Patient deleted successfully')
      getData()
    }

  } catch (error) {
    console.log(error)
    alert('Delete failed')
  }

}


const onEditClick = (eachData) => {

  setEditId(eachData.id)

  setName(eachData.name)
  setAge(eachData.age)
  setPhone(eachData.phone)
  setBloodGroup(eachData.bloodGroup)

}

const onUpdateClick=async()=>{

}



  const filteredPatients = patient.filter((eachData) =>
  
    eachData.bloodGroup.toLowerCase().includes(filterBlood.toLowerCase())
  )

  return (

    <Container>

      <Typography
        variant="h4"
        align="center"
        sx={{ mt: 3, mb: 3 }}
      >
        Hospital Management
      </Typography>

      <Typography variant="h6" sx={{ mb: 2 }}>
        Add Patient Details
      </Typography>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          Width: 400
        }}
      >

        <TextField
          label="Patient Name"value={name}onChange={(e) => setName(e.target.value)}/>
        <TextField
          label="Age" value={age}onChange={(e) => setAge(e.target.value)}/>
        <TextField
          label="Phone"value={phone}onChange={(e) => setPhone(e.target.value)}/>
        <TextField
          label="Blood Group" value={bloodGroup}onChange={(e) => setBloodGroup(e.target.value)}/>


        <Button variant="contained"onClick={onAddClick}> ADD PATIENT </Button>
        

      </Box>

      <Typography variant="h6" sx={{ mt: 4, mb: 2 }}>
        Filter Patients by Blood Group
      </Typography>

      <TextField
        label="Search Blood Group" value={filterBlood} onChange={(e) => setFilterBlood(e.target.value)}
        sx={{ width: 250 }}
      />

      <Box
        sx={{
          display: 'flex',
          gap: 2,
          mt: 3,
          mb: 4
        }}
      >



        {filteredPatients.map((eachData) => (

          <Box
            key={eachData.id}
            sx={{ width: 250 }}
          >

            <Box>
              <Typography variant="h6">{eachData.name}</Typography>
              <Typography>Age: {eachData.age}</Typography>
              <Typography>Phone: {eachData.phone}</Typography>
              <Typography>Blood Group: {eachData.bloodGroup} </Typography>

              <Button variant="contained"onClick={() => onDeleteClick(eachData.id)}>DELETE</Button>
              <Button variant="contained"onClick={() => onEditClick(eachData.id)}>EDIT</Button>
            </Box>

          </Box>

        ))}

      </Box>

      {filteredPatients.length === 0 && (
        <Typography>
          No patients found
        </Typography>
      )}

    </Container>

  )

}

export default Home