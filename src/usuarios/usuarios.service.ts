import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from '../entities/usuario.entity';
import { Rol } from '../entities/rol.entity';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepo: Repository<Usuario>,
  ) {}

  // Crear usuario
  async create(data: Partial<Usuario>) {
    // Creamos el objeto usuario incluyendo la relación con Rol
    const usuario = this.usuarioRepo.create({
      ...data,
      rol: { id_rol: data.id_rol } as Rol, // 🔹 relacionamos por id_rol
    });

    return await this.usuarioRepo.save(usuario);
  }

  // Listar todos
  findAll() {
    return this.usuarioRepo.find({
      relations: ['rol'], // 🔹 traer también el rol
    });
  }

  // Buscar por ID
  findOne(id: number) {
    return this.usuarioRepo.findOne({
      where: { id_usuario: id },
      relations: ['rol'],
    });
  }

  // Actualizar
  async update(id: number, data: Partial<Usuario>) {
    // Si viene id_rol, seteamos la relación
    const updateData: any = { ...data };
    if (data.id_rol) {
      updateData.rol = { id_rol: data.id_rol } as Rol;
    }

    await this.usuarioRepo.update(id, updateData);
    return this.findOne(id);
  }

  // Eliminar (borrado lógico)
  async remove(id: number) {
    await this.usuarioRepo.update(id, { borrado: true });
    return { message: `Usuario ${id} marcado como borrado` };
  }
}
