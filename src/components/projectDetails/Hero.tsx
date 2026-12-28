import { useParams } from "react-router-dom";
import useProjects from "../../hooks/useProjects";
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Image,
  Link,
  SimpleGrid,
  Text,
} from "@chakra-ui/react";
import Navbar from "../home/Navbar";
import { ExternalLinkIcon } from "@chakra-ui/icons";
import { AnimationBox } from "../../animations/AnimationBox";
import { FaArrowRight } from "react-icons/fa";

const Hero = () => {
  const projects = useProjects();
  const { slug } = useParams();

  const selectedProject = projects.find(
    (item) => item.slug?.toLocaleLowerCase() === slug?.toLocaleLowerCase(),
  );

  return (
    <>
      <Container maxW="container.xl">
        <Navbar />
        <AnimationBox>
          <Box
            mt="100px"
            borderRadius="20px"
            // height={{ base: "", md: "", lg: "750px" }}
            overflow="hidden"
          >
            <Heading color="white" textAlign="center">
              {selectedProject?.title}
            </Heading>
            <Image
              mt="40px"
              src={selectedProject?.image}
              borderRadius="10px"
              w="100%"
              height={{ base: "250px", md: "500px", lg: "650px" }}
            />
          </Box>

          {selectedProject?.images && selectedProject.images.length > 1 && (
            <Box mt="30px">
              <SimpleGrid columns={{ base: 1, md: 2 }} gap="8">
                {selectedProject.images.map((img, index) => {
                  return (
                    <Image
                      key={index}
                      src={img}
                      borderRadius="10px"
                      objectFit="cover"
                      w="100%"
                      h="300px"
                    />
                  );
                })}
              </SimpleGrid>
            </Box>
          )}

          <AnimationBox display={{ base: "block", md: "flex" }} gap="8">
            <Box
              flex="1"
              backgroundColor="#161b22"
              borderRadius="20px"
              mt={{ base: "30px", md: "30px" }}
              p={{ base: "6", lg: "10" }}
            >
              <Heading color="white" fontSize="xl" mb="20x">
                Tools
              </Heading>
              <SimpleGrid columns={{ base: 2, lg: 3 }} gap="3" mt="20px">
                {selectedProject?.tools.map((item) => (
                  <Button
                    variant="outline"
                    color="#929b8d"
                    borderRadius="50px"
                    borderColor="white"
                    colorScheme=""
                    maxWidth="100%"
                    cursor="default"
                  >
                    {item}
                  </Button>
                ))}
              </SimpleGrid>
            </Box>
            <Box
              flex="2"
              backgroundColor="#161b22"
              borderRadius="20px"
              mt="30px"
              p={{ base: "6", md: "10" }}
            >
              <Heading color="white" fontSize="xl">
                Description
              </Heading>
              <Text color="white" mt="20px">
                {selectedProject?.fullDescription}
              </Text>
              <Box
                display={{
                  base: selectedProject?.githubLink ? "flex" : "block",
                  md: "flex",
                }}
                mt="20px"
                gap={{ base: "3", md: "4" }}
              >
                {selectedProject?.liveLink && (
                  <Link href={selectedProject?.liveLink} target="_blank">
                    <Button
                      rightIcon={<ExternalLinkIcon mt="-2px" fontSize="md" />}
                      alignItems="center"
                      bgColor="#56d364"
                      transition=" all 0.3s ease-in-out"
                      _hover={{
                        backgroundColor: "#46ad52",
                        transform: "translateY(-0.1rem)",
                      }}
                    >
                      Live Link
                    </Button>
                  </Link>
                )}
                {selectedProject?.githubLink && (
                  <Link href={selectedProject?.githubLink} target="_blank">
                    <Button
                      rightIcon={<ExternalLinkIcon mt="-2px" fontSize="md" />}
                      bgColor="#56d364"
                      transition=" all 0.3s ease-in-out"
                      _hover={{
                        backgroundColor: "#46ad52",
                        transform: "translateY(-0.2rem)",
                      }}
                      // ml={{ base: "7px", md: "0px" }}
                    >
                      Github
                    </Button>
                  </Link>
                )}
                {/* {selectedProject?.storeFrontOne && (
                  <Link href={selectedProject?.storeFrontOne} target="_blank">
                    <Button
                      rightIcon={<ExternalLinkIcon mt="-2px" fontSize="md" />}
                      bgColor="#56d364"
                      transition=" all 0.3s ease-in-out"
                      _hover={{
                        backgroundColor: "#46ad52",
                        transform: "translateY(-0.2rem)",
                      }}
                      mt={{ base: "20px", md: "0px" }}
                    >
                      Ngemi Homecoming Store
                    </Button>
                  </Link>
                )} */}

                {selectedProject?.storeFrontTwo && (
                  <Link href={selectedProject?.storeFrontTwo} target="_blank">
                    <Button
                      rightIcon={<ExternalLinkIcon mt="-2px" fontSize="md" />}
                      bgColor="#56d364"
                      transition=" all 0.3s ease-in-out"
                      _hover={{
                        backgroundColor: "#46ad52",
                        transform: "translateY(-0.2rem)",
                      }}
                      mt={{ base: "20px", md: "0px" }}
                    >
                      Blaqfiti Store
                    </Button>
                  </Link>
                )}
              </Box>
            </Box>
          </AnimationBox>

          <Box
            backgroundColor="#161b22"
            borderRadius="20px"
            mt="30px"
            p={{ base: "6", md: "10" }}
          >
            <Heading color="white" fontSize="xl" mb="10px">
              Deliverables
            </Heading>

            <AnimationBox>
              {selectedProject?.deliverables.map((del, index) => (
                <Flex
                  key={index}
                  color="#929b8d"
                  gap="2"
                  alignItems="center"
                  mt="20px"
                >
                  <FaArrowRight />
                  <Text>{del}</Text>
                </Flex>
              ))}
            </AnimationBox>
          </Box>
        </AnimationBox>
      </Container>
    </>
  );
};

export default Hero;
