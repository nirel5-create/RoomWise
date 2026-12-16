using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using RoomWise.Entities;

namespace RoomWise.BL
{
    public interface ICRUD<T>
    {
        List<T> GetAll();
        T Get(int id);
        OperationResult AddNew(T entity);
        OperationResult Update(T entity);
        OperationResult Delete(int id);
    }
}
