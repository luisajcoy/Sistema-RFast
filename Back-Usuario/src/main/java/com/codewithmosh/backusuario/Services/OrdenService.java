package com.codewithmosh.backusuario.Services;

import com.codewithmosh.backusuario.Dto.OrdenDto;
import com.codewithmosh.backusuario.Mapper.OrdenMapper;
import com.codewithmosh.backusuario.Mapper.OrdenMapperImpl;
import com.codewithmosh.backusuario.Models.Orden;
import com.codewithmosh.backusuario.Repository.RegistroOrden;
import com.codewithmosh.backusuario.Repository.RegistroRepo;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrdenService {
    private final RegistroOrden registroOrden;
    private final OrdenMapper ordenMapper;

    public OrdenService(RegistroOrden registroOrden, OrdenMapper ordenMapper) {
        this.registroOrden = registroOrden;
        this.ordenMapper = ordenMapper;
    }

    public List<OrdenDto> obtenerOrdenes(Long numeroIdentificacion) {
        List<Orden> ordenes = registroOrden.findByHistoriaClinica_Usuario_NumeroIdentificacion(numeroIdentificacion);
        return ordenMapper.toDtoList(ordenes);
    }

    //metodo para filtrar por numero de orden
    public List<OrdenDto> filtrarOrdenes(String numeroOrden, Long numeroIdentificacion){
        List<Orden> ordenes = registroOrden
                .findByNumeroOrdenAndHistoriaClinica_Usuario_NumeroIdentificacion(numeroOrden, numeroIdentificacion);
        return ordenMapper.toDtoList(ordenes);
    }

    //Metodo para filtrar por rango de fecha
    public List<OrdenDto> filtrarPorMes(
            Long numeroIdentificacion, int mes, int anio){
        //primer dia del mes
        LocalDate fechaInicio = LocalDate.of(anio, mes, 1);
        //Ultimo dia del mes
        LocalDate fechaFin = fechaInicio.withDayOfMonth(fechaInicio.lengthOfMonth());
        List<Orden> ordenes = registroOrden.findByHistoriaClinica_Usuario_NumeroIdentificacionAndFechaOrdenBetween(
                numeroIdentificacion, fechaInicio, fechaFin);
        return ordenMapper.toDtoList(ordenes);
    }

    //Metodo poara ordenar por fecha(asc and desc)
    public List<OrdenDto> listarPorFecha(Long numeroIdentificacion, String orden){
        Sort sort = "asc".equalsIgnoreCase(orden)
                ? Sort.by("fechaOrden").ascending()
                : Sort.by("fechaOrden").descending();

        List<Orden> ordenes = registroOrden
                .findByHistoriaClinica_Usuario_NumeroIdentificacion(numeroIdentificacion, sort);
        return ordenMapper.toDtoList(ordenes);


    }
}
