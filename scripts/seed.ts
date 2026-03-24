import { PrismaClient } from '@prisma/client'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const prisma = new PrismaClient()

async function main() {
  const companiesPath = path.join(__dirname, '../data/seed/companies.json')
  const deadApisPath = path.join(__dirname, '../data/seed/dead-apis.json')
  const lifeSupportPath = path.join(__dirname, '../data/seed/life-support.json')

  const companiesData = JSON.parse(fs.readFileSync(companiesPath, 'utf8'))
  const deadApisData = JSON.parse(fs.readFileSync(deadApisPath, 'utf8'))
  const lifeSupportData = JSON.parse(fs.readFileSync(lifeSupportPath, 'utf8'))

  console.log('Seeding companies...')
  for (const company of companiesData) {
    await prisma.company.upsert({
      where: { slug: company.slug },
      update: company,
      create: company,
    })
  }

  const companies = await prisma.company.findMany()
  const companyMap = new Map(companies.map(c => [c.slug, c.id]))

  console.log('Seeding dead APIs...')
  for (const api of deadApisData) {
    const { companySlug, ...apiData } = api
    await prisma.deadApi.upsert({
      where: { slug: api.slug },
      update: {
        ...apiData,
        companyId: companyMap.get(companySlug),
        bornDate: apiData.bornDate ? new Date(apiData.bornDate) : null,
        diedDate: apiData.diedDate ? new Date(apiData.diedDate) : null,
        announcedDate: apiData.announcedDate ? new Date(apiData.announcedDate) : null,
      },
      create: {
        ...apiData,
        companyId: companyMap.get(companySlug),
        bornDate: apiData.bornDate ? new Date(apiData.bornDate) : null,
        diedDate: apiData.diedDate ? new Date(apiData.diedDate) : null,
        announcedDate: apiData.announcedDate ? new Date(apiData.announcedDate) : null,
      },
    })
  }

  console.log('Seeding life support APIs...')
  for (const api of lifeSupportData) {
    const { companySlug, ...apiData } = api
    await prisma.lifeSupportApi.upsert({
      where: { slug: api.slug },
      update: {
        ...apiData,
        companyId: companyMap.get(companySlug),
        deprecationDate: apiData.deprecationDate ? new Date(apiData.deprecationDate) : null,
        expectedDeathDate: apiData.expectedDeathDate ? new Date(apiData.expectedDeathDate) : null,
      },
      create: {
        ...apiData,
        companyId: companyMap.get(companySlug),
        deprecationDate: apiData.deprecationDate ? new Date(apiData.deprecationDate) : null,
        expectedDeathDate: apiData.expectedDeathDate ? new Date(apiData.expectedDeathDate) : null,
      },
    })
  }

  console.log('Seed completed successfully.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
