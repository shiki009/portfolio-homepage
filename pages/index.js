import React, { useState } from 'react'
import {
  Link,
  Container,
  Button,
  Box,
  Heading,
  Image,
  List,
  ListItem,
  Icon,
  useColorModeValue,
  Collapse, Tooltip
} from '@chakra-ui/react'
import Section from '../components/section'
import Paragraph from '../components/paragraph'
import { BioSection, BioYear } from '../components/bio'
import { IoLogoInstagram, IoLogoGithub, IoLogoLinkedin } from 'react-icons/io5'

const Page = () => {
  const [showMore, setShowMore] = useState(false)
  const [showMoreFsHead, setShowMoreFsHead] = useState(false)
  const [showMoreHead, setShowMoreHead] = useState(false)
  const [showMoreBsc, setShowMoreBsc] = useState(false)
  const [showMoreMsc, setShowMoreMsc] = useState(false)

  return (
    <Container>
      <Box
        position="relative"
        zIndex="3" // Ensures it is above LazyDonut
        borderRadius="lg"
        bg={useColorModeValue('whiteAlpha.500', 'whiteAlpha.200')}
        p={3}
        mb={6}
        align="center"
        transition="0.3s ease-in-out"
        _hover={{
          bgGradient: 'linear(to-r, red.500, orange.500, yellow.500)',
          backgroundSize: '200% 200%',
          animation: 'fireEffect 1s infinite alternate',
          color: 'white',
          boxShadow: '0 0 20px rgba(255, 69, 0, 0.8)'
        }}
        sx={{
          '@keyframes fireEffect': {
            '0%': { backgroundPosition: '0% 50%' },
            '50%': { backgroundPosition: '100% 50%' },
            '100%': { backgroundPosition: '0% 50%' }
          }
        }}
      >
        Hello, I&apos;m a CTO based in Estonia!
      </Box>
      <Box display={{ md: 'flex' }}>
        <Box flexGrow={1}>
          <Heading as="h2" variant="page-title">
            Vladislav Šikirjavõi
          </Heading>
          <p>CTO · Planning, building and shipping software</p>
        </Box>
        <Box
          flexShrink={0}
          mt={{ base: 4, md: 0 }}
          ml={{ md: 6 }}
          textAlign="center"
        >
          <Image
            borderColor="whiteAlpha.800"
            borderWidth={2}
            borderStyle="solid"
            maxWidth="100px"
            display="inline-block"
            borderRadius="full"
            src="/images/logo.jpg"
            alt="Vladislav Šikirjavõi"
          />
        </Box>
      </Box>

      <Section delay={0.1}>
        <Heading as="h3" variant="section-title">
          Summary
        </Heading>
        <Paragraph>
          CTO at{' '}
          <Link target="_blank" rel="noopener noreferrer" href="https://www.avokaado.io/">
            Avokaado
          </Link>
          . I plan, lead teams, write code, and deploy — across the full stack
          and infrastructure. Background in backend engineering, cloud
          infrastructure (Azure, Google Cloud, AWS), and AI systems. I have been building software
          professionally since 2018.
        </Paragraph>
      </Section>
      <Section delay={0.2}>
        <Heading as="h3" variant="section-title">
          Bio
        </Heading>
        <BioSection>
          <BioYear>1994</BioYear>
          Born in Haapsalu, Estonia
        </BioSection>
        <BioSection>
          <BioYear>2016</BioYear>
          Completed the Bachelor&apos;s Program in the Tallinn University of
          Technology
          <Button size="xs" ml={2} aria-label="Show BSc thesis" aria-expanded={showMoreBsc} onClick={() => setShowMoreBsc(!showMoreBsc)}>
            {showMoreBsc ? '-' : '+'}
          </Button>
          <Collapse in={showMoreBsc} animateOpacity>
            <Box
              mt={2}
              p={3}
              borderWidth={1}
              borderRadius="md"
              bg={useColorModeValue('gray.100', 'gray.700')}
            >
              <Paragraph>
                <Link
                  target="_blank" rel="noopener noreferrer"
                  href="https://digikogu.taltech.ee/et/Item/7ab426de-79c9-4bab-a5ef-fc15f4cd738d"
                >
                  Thesis: Implementation of Scrumban in a small software
                  development company
                </Link>
              </Paragraph>
            </Box>
          </Collapse>
        </BioSection>
        <BioSection>
          <BioYear>2018</BioYear>
          Completed the Master&apos;s Program in the Tallinn University of
          Technology
          <Button size="xs" ml={2} aria-label="Show MSc thesis" aria-expanded={showMoreMsc} onClick={() => setShowMoreMsc(!showMoreMsc)}>
            {showMoreMsc ? '-' : '+'}
          </Button>
          <Collapse in={showMoreMsc} animateOpacity>
            <Box
              mt={2}
              p={3}
              borderWidth={1}
              borderRadius="md"
              bg={useColorModeValue('gray.100', 'gray.700')}
            >
              <Paragraph>
                <Link
                  target="_blank" rel="noopener noreferrer"
                  href="https://digikogu.taltech.ee/et/Item/43135ad8-e53f-4a18-8f7b-077ba361f70d"
                >
                  Thesis: Topic patterns extraction from legal texts
                </Link>
              </Paragraph>
            </Box>
          </Collapse>
        </BioSection>
        <BioSection>
          <BioYear>2018 to April 2024</BioYear>
          Worked at{' '}
          <Link target="_blank" rel="noopener noreferrer" href="https://www.feelingstream.com/">
            Feelingstream
          </Link>{' '}
          as Lead Developer
          <Button size="xs" ml={2} aria-label="Show Lead Developer details" aria-expanded={showMore} onClick={() => setShowMore(!showMore)}>
            {showMore ? '-' : '+'}
          </Button>
          <Collapse in={showMore} animateOpacity>
            <Box
              mt={2}
              p={3}
              borderWidth={1}
              borderRadius="md"
              bg={useColorModeValue('gray.100', 'gray.700')}
            >
              <Paragraph>
                🛠 <strong>Built</strong> the core analytics platform from
                scratch using <strong>Flask/Django</strong>, PostgreSQL,
                Elasticsearch, React, and TypeScript.
                <br />
                🛠 <strong>Developed and maintained</strong> microservices
                integrating with{' '}
                <strong>Genesys, Kafka, and Zendesk</strong>.
                <br />
                🛠 <strong>Designed</strong> real-time AI-driven insights
                delivery based on customer conversations.
                <br />
                🛠 <strong>Led</strong> the full <strong>Azure</strong> setup,
                from applications to Kubernetes deployments with{' '}
                <strong>ArgoCD</strong> and Helm charts.
              </Paragraph>
            </Box>
          </Collapse>
        </BioSection>
        <BioSection>
          <BioYear>April 2024 to March 2025</BioYear>
          Worked at{' '}
          <Link target="_blank" rel="noopener noreferrer" href="https://www.feelingstream.com/">
            Feelingstream
          </Link>{' '}
          as Head of Product
          <Button size="xs" ml={2} aria-label="Show Head of Product details" aria-expanded={showMoreFsHead} onClick={() => setShowMoreFsHead(!showMoreFsHead)}>
            {showMoreFsHead ? '-' : '+'}
          </Button>
          <Collapse in={showMoreFsHead} animateOpacity>
            <Box
              mt={2}
              p={3}
              borderWidth={1}
              borderRadius="md"
              bg={useColorModeValue('gray.100', 'gray.700')}
            >
              <Paragraph>
                🛠 <strong>Led</strong> product strategy and roadmap for
                Feelingstream&apos;s conversation analytics platform.
                <br />
                🛠 <strong>Designed and shipped</strong>{' '}
                <strong>Automatic Quality Score</strong> and{' '}
                <strong>Automatic Summary</strong> — the first LLM-powered
                features in the product.
                <br />
                🛠 <strong>Collaborated</strong> with enterprise clients in
                banking and telecom to define requirements and validate
                solutions.
                <br />
                🛠 <strong>Oversaw</strong> ISO27001 certification process for
                data security and compliance.
              </Paragraph>
            </Box>
          </Collapse>
        </BioSection>
        <BioSection>
          <BioYear>April 2025 to present</BioYear>
          Working at{' '}
          <Link target="_blank" rel="noopener noreferrer" href="https://www.avokaado.io/">
            Avokaado
          </Link>{' '}
          as CTO
          <Button
            size="xs"
            ml={2}
            aria-label="Show CTO details"
            aria-expanded={showMoreHead}
            onClick={() => setShowMoreHead(!showMoreHead)}
          >
            {showMoreHead ? '-' : '+'}
          </Button>
          <Collapse in={showMoreHead} animateOpacity>
            <Box
              mt={2}
              p={3}
              borderWidth={1}
              borderRadius="md"
              bg={useColorModeValue('gray.100', 'gray.700')}
            >
              <Paragraph>
                🚀 <strong>Took</strong> Avokaado&apos;s AI products from
                prototype to production with enterprise customers.
                <br />
                🛠 <strong>Planning</strong> the technical roadmap and
                architecture for Avokaado&apos;s contract lifecycle management
                platform.
                <br />
                👥 <strong>Leading</strong> the engineering team — hiring,
                code reviews, sprint planning, and day-to-day execution.
                <br />
                💻 <strong>Hands-on development</strong> across backend,
                frontend, and infrastructure.
                <br />
                🚢 <strong>Deploying and maintaining</strong> production
                systems and CI/CD pipelines, mainly on <strong>Google Cloud</strong>.
                <br />
                💰 <strong>Reduced</strong> cloud costs and fixed scheduled jobs
                across the whole cluster.
                <br />
                🔒 <strong>Driving</strong> ISO 27001 and SOC 2 compliance: risk
                management, incident response, vulnerability management,
                audit evidence and customer security reviews.
              </Paragraph>
            </Box>
          </Collapse>
        </BioSection>
      </Section>
      <Section delay={0.2}>
        <Heading as="h3" variant="section-title">
          Skills
        </Heading>
        <BioSection>
          <BioYear>🐍</BioYear>
          <strong>Backend:</strong> Python, Flask, Django, Node.js, PostgreSQL, MySQL, Redis, Celery, RabbitMQ, Kafka, Elasticsearch
        </BioSection>
        <BioSection>
          <BioYear>⚛️</BioYear>
          <strong>Frontend:</strong> TypeScript, React, Next.js, Tailwind CSS
        </BioSection>
        <BioSection>
          <BioYear>🤖</BioYear>
          <strong>AI:</strong> AI agents, MCP, LangGraph, OpenAI, Claude, AWS Bedrock, NLP, speech recognition
        </BioSection>
        <BioSection>
          <BioYear>⚡</BioYear>
          <strong>AI-assisted engineering:</strong> Claude Code, custom skills and agents, MCP integrations, AI-assisted code review and operations
        </BioSection>
        <BioSection>
          <BioYear>☁️</BioYear>
          <strong>Cloud:</strong> Azure, Google Cloud, AWS, Hetzner, Kubernetes, Docker, Terraform/OpenTofu, Helm, ArgoCD, CI/CD
        </BioSection>
        <BioSection>
          <BioYear>🏗</BioYear>
          <strong>Architecture:</strong> Scalable microservices, event-driven architectures, high-availability systems
        </BioSection>
        <BioSection>
          <BioYear>🔒</BioYear>
          <strong>Security &amp; compliance:</strong> ISO 27001, SOC 2, risk management, incident response, vulnerability management, SAST/SCA, SSO (OIDC/SAML)
        </BioSection>
        <BioSection>
          <BioYear>🎯</BioYear>
          <strong>Leadership:</strong> Technical strategy, hiring, mentoring, enterprise customers
        </BioSection>
      </Section>
      <Section delay={0.2}>
        <Heading as="h3" variant="section-title">
          Projects
        </Heading>
        <BioSection>
          <BioYear>⚖️</BioYear>
          <Link target="_blank" rel="noopener noreferrer" href="https://avokaado.io/avo">
            Avo by Avokaado
          </Link>
          {' '}
          - Governed AI agents for legal teams, covering intake, review, negotiation and approval. Co-built hands-on with a small team using Next.js, PostgreSQL and LangGraph. Works in Slack, Teams and Jira, with Google Docs and Word add-ins whose suggested edits the lawyer can accept or reject.
        </BioSection>
        <BioSection>
          <BioYear>🔌</BioYear>
          <strong>Avokaado MCP Server</strong>
          {' '}
          - Lets AI assistants such as Claude work securely with a company&apos;s contracts. Designed and built from prototype to production, with per-user access control, signed identity and audit logging.
        </BioSection>
        <BioSection>
          <BioYear>☁️</BioYear>
          <strong>Avokaado Cloud Platform</strong>
          {' '}
          - Kubernetes infrastructure running isolated customer workspaces on Google Cloud. Terraform/OpenTofu, Helm and ArgoCD.
        </BioSection>
        <BioSection>
          <BioYear>🧩</BioYear>
          <strong>Tetriswork</strong>
          {' '}
          - My personal AI toolkit for running a CTO&apos;s day: 15 custom Claude Code skills for daily priorities, code review, ticket diagnosis, release checks and compliance evidence. Drafts by default, with a human approving what goes out.
        </BioSection>
        <BioSection>
          <BioYear>🔍</BioYear>
          <Link target="_blank" rel="noopener noreferrer" href="https://www.feelingstream.com/product-overview/">
            Vision
          </Link>
          {' '}
          - Conversation analytics platform for large enterprises. Built from scratch, including the core backend, microservices, and AI-powered insights layer.
        </BioSection>
        <BioSection>
          <BioYear>📊</BioYear>
          <Link target="_blank" rel="noopener noreferrer" href="https://www.feelingstream.com/automatic-quality-score-with-genai/">
            Automatic Quality Score
          </Link>
          {' & '}
          <Link target="_blank" rel="noopener noreferrer" href="https://www.feelingstream.com/automatic-summary/">
            Automatic Summary
          </Link>
          {' '}
          - LLM-based scoring and summaries of customer service calls, reducing manual review and after-call work. Designed and led the development end-to-end.
        </BioSection>
      </Section>
      <Section delay={0.3}>
        <Heading as="h3" variant="section-title">
          I ♥
        </Heading>
        <Paragraph>
          Football, Padel, Film industry, Strategy board games, KotKot
        </Paragraph>
      </Section>
      <Section delay={0.3}>
        <Heading as="h3" variant="section-title">
          On the web
        </Heading>
        <List>
          <ListItem>
            <Tooltip
              label="Most contributions are in private company repositories"
              aria-label="GitHub Info"
            >
              <Link href="https://github.com/shiki009" target="_blank" rel="noopener noreferrer">
                <Button
                  variant="ghost"
                  colorScheme="teal"
                  leftIcon={<Icon as={IoLogoGithub} />}
                >
                  @shiki009 (1,000+ contributions/year)
                </Button>
              </Link>
            </Tooltip>
          </ListItem>
          <ListItem>
            <Link href="https://www.linkedin.com/in/vladislav-sikirjavoi/" target="_blank" rel="noopener noreferrer">
              <Button
                variant="ghost"
                colorScheme="teal"
                leftIcon={<Icon as={IoLogoLinkedin} />}
              >
                vladislav-sikirjavoi
              </Button>
            </Link>
          </ListItem>
          <ListItem>
            <Link href="https://instagram.com/v_shiki" target="_blank" rel="noopener noreferrer">
              <Button
                variant="ghost"
                colorScheme="teal"
                leftIcon={<Icon as={IoLogoInstagram} />}
              >
                @v_shiki
              </Button>
            </Link>
          </ListItem>
          <ListItem>
            <Link href="mailto:vladislav.sikirjavoi@gmail.com">
              <Button
                variant="ghost"
                colorScheme="teal"
              >
                vladislav.sikirjavoi@gmail.com
              </Button>
            </Link>
          </ListItem>
        </List>
      </Section>
    </Container>
  )
}

export default Page
