import fastify from "fastify";
import Cors from "@fastify/cors";

const server = fastify({logger: true});
server.register(Cors, {
    origin: "*",
});

const teams = [
    {id: 1, name: "McLaren Formula 1 Team", base:"Woking, United Kingdom"},
    {id: 2, name: "Scuderia Ferrari HP", base:"Maranello, Italy"},
    {id: 3, name: "Mercedes-AMG PETRONAS Formula One Team", base:"Brackley, United Kingdom"},
    {id: 4, name: "Oracle Redbull Racing", base:"Milton Keynes, United Kingdom"},
    {id: 5, name: "Atlassian Williams Racing", base:"Grove, United Kingdom"},
    {id: 6, name: "Aston Martin Aramco Formula One Team", base:"Silverstone, United Kingdom"},
    {id: 7, name: "Stake F1 Team Kick Sauber", base:"Hinwil, Switzerland"},
    {id: 8, name: "Visa Cash App Racing Bulls Formula One Team", base:"Faenza, Italy"},
    {id: 9, name: "MoneyGram Haas F1 Team", base:"Kannapolis, United States"},
    {id: 10, name: "BWT Alpine Formula One Team", base:"Enstone, United Kingdom"}]

    const drivers = [
    {id: 1, name: "Oscar Piastri", team:"McLaren Formula 1 Team"},
    {id: 2, name: "Lando Norris", team:"McLaren Formula 1 Team"},
    {id: 3, name: "Charles Leclerc", team:"Scuderia Ferrari HP"},
    {id: 4, name: "Lewis Hamilton", team:"Scuderia Ferrari HP"},
    {id: 5, name: "Max Verstappen", team:"Oracle Redbull Racing"},
    {id: 6, name: "Yuki Tsunoda", team:"Oracle Redbull Racing"},
    {id: 7, name: "George Russell", team:"Mercedes-AMG PETRONAS Formula One Team"},
    {id: 8, name: "Kimi Antonelli", team:"Mercedes-AMG PETRONAS Formula One Team"},
    {id: 9, name: "Lance Stroll", team:"Aston Martin Aramco Formula One Team"},
    {id: 10, name: "Fernando Alonso", team:"Aston Martin Aramco Formula One Team"},
    {id: 11, name: "Gabriel Bortoleto", team:"Stake F1 Team Kick Sauber"},
    {id: 12, name: "Nico Hulkenberg", team:"Stake F1 Team Kick Sauber"},
    {id: 13, name: "Carlos Sainz ", team:"Atlassian Williams Racing"},
    {id: 14, name: "Alexander Albon", team:"Atlassian Williams Racing"},
    {id: 15, name: "Oliver Bearman", team:"MoneyGram Haas F1 Team"},
    {id: 16, name: "Esteban Ocon", team:"MoneyGram Haas F1 Team"},
    {id: 17, name: "Pierre Gasly", team:"BWT Alpine Formula One Team"},
    {id: 18, name: "Franco Collapinto", team:"BWT Alpine Formula One Team"},
    {id: 19, name: "Isac Hadjar", team:"Visa Cash App Racing Bulls Formula One Team"},
    {id: 20, name: "Liam Lawson", team:"Visa Cash App Racing Bulls Formula One Team"}
]


server.get("/teams", async(request,response) =>{
    response.type("application/json").code(200);
    return {teams}
});

server.get("/drivers", async(request,response) =>{
    response.type("application/json").code(200);
    return {drivers}
})

interface DriverParams {
    id: string;
}

server.get<{Params:DriverParams}>("/drivers/:id", async(request,response) =>{
    const id = parseInt(request.params.id) ;
    const driver = drivers.find((d) => d.id === id);

    if(!driver){
         response.type("application/json").code(200);
          return {message :"Driver not found"};
    } else {
        response.type("application/json").code(200);
        return {driver};
    }
})

server.listen({port: 3333}, () => {
    console.log("Server init");
});