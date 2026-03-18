import React, { useState } from 'react'
import '../SignUp.scss'
import TextFieldBox from './TextField'
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

function SignUp() {

    let [form, setForm] = useState({})

    function save(name, value) {
        setForm({ ...form, [name]: value })

    }

    return (
        <div className='bb'>
            <h3>SIGN UP</h3>
            <div className='box'>
                <p>Create Account</p>
                <div className='login'>
                    <TextFieldBox label="Full Name" save={save} /> <br />
                    <TextFieldBox label="Email" save={save} /><br />
                    <TextFieldBox label="Password" save={save} />
                    <li style={{ display: 'flex', justifyContent: 'center' }}>
                    </li>
                </div>
                <div>
                    <button>Create Account</button>
                </div>
                <h4>Already have an account? </h4>
            </div>
        </div>
    )
}

export default SignUp