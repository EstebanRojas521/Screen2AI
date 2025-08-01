export const submitPrompt = async (text: string, image: string | null) => {
    console.log('🧠 Submitting prompt...')
    console.log('📝 Text:', text)
    console.log('🖼️ Image (base64):', image?.substring(0, 100) + '...') // just log first 100 chars
    return { message: 'Mock response: success' }
  }
  