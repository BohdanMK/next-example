import bcryptjs from 'bcryptjs'

export async function saltAndHashPassword(password: string): Promise<string> {
    const saltRounds = 10
    const salt = await bcryptjs.genSalt(saltRounds)
    const hashedPassword = await bcryptjs.hash(password, salt)
    return hashedPassword
}