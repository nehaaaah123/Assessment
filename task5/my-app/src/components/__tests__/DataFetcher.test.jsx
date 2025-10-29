import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import axios from 'axios'
import DataFetcher from '../DataFetcher'

jest.mock('axios')

test('renders heading, button and performs a fetch (simple)', async () => {
  axios.get.mockResolvedValueOnce({ data: { results: [] } })

  render(<DataFetcher />)
expect(screen.getByText("Neha's Api Data")).toBeInTheDocument();
expect(screen.getByRole('button', { name: "Change Profile" })).toBeInTheDocument();
})
