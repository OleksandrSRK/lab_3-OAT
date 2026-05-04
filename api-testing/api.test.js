import axios from 'axios'

//     GET (all)
describe('GET /posts (all)', () => {
  let response

  beforeEach(async () => {
    response = await axios.get('https://jsonplaceholder.typicode.com/posts')
  })

  test('should return status 200', () => {
    expect(response.status).toBe(200)
  })

  test('should return OK', () => {
    expect(response.statusText).toBe('OK')
  })

  test('should have body', () => {
    expect(response.data).toBeDefined()
  })

  test('should be array', () => {
    expect(response.data).toBeInstanceOf(Array)
  })

  test('should contain id', () => {
    const hasId = response.data.some(item => item.id !== undefined)
    expect(hasId).toBe(true)
  })
})


//     GET by id
describe('GET /posts/:id', () => {
  let response

  beforeEach(async () => {
    response = await axios.get('https://jsonplaceholder.typicode.com/posts/1')
  })

  test('should return status 200', () => {
    expect(response.status).toBe(200)
  })

  test('should have id = 1', () => {
    expect(response.data.id).toBe(1)
  })

  test('should have title', () => {
    expect(response.data.title).toBeDefined()
  })

  test('should have body', () => {
    expect(response.data.body).toBeDefined()
  })

  test('should have userId', () => {
    expect(response.data.userId).toBeDefined()
  })
})


//     POST
describe('POST /posts', () => {
  let response

  beforeEach(async () => {
    response = await axios.post('https://jsonplaceholder.typicode.com/posts', {
      title: 'test',
      body: 'test body',
      userId: 1
    })
  })

  test('should return status 201', () => {
    expect(response.status).toBe(201)
  })

  test('should return id', () => {
    expect(response.data.id).toBeDefined()
  })

  test('should return title', () => {
    expect(response.data.title).toBe('test')
  })

  test('should return body', () => {
    expect(response.data.body).toBe('test body')
  })

  test('should return userId', () => {
    expect(response.data.userId).toBe(1)
  })
})


//     PUT
describe('PUT /posts/:id', () => {
  let response

  beforeEach(async () => {
    response = await axios.put('https://jsonplaceholder.typicode.com/posts/1', {
      id: 1,
      title: 'updated',
      body: 'updated body',
      userId: 1
    })
  })

  test('should return status 200', () => {
    expect(response.status).toBe(200)
  })

  test('should update title', () => {
    expect(response.data.title).toBe('updated')
  })

  test('should update body', () => {
    expect(response.data.body).toBe('updated body')
  })

  test('should keep id', () => {
    expect(response.data.id).toBe(1)
  })

  test('should keep userId', () => {
    expect(response.data.userId).toBe(1)
  })
})


//     DELETE
describe('DELETE /posts/:id', () => {
  let response

  beforeEach(async () => {
    response = await axios.delete('https://jsonplaceholder.typicode.com/posts/1')
  })

  test('should return status 200', () => {
    expect(response.status).toBe(200)
  })

  test('should have empty body', () => {
    expect(response.data).toEqual({})
  })

  test('should be delete method', () => {
    expect(response.config.method).toBe('delete')
  })

  test('should have config', () => {
    expect(response.config).toBeDefined()
  })

  test('should return headers', () => {
    expect(response.headers).toBeDefined()
  })
})



